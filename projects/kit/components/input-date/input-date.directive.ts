import {
    computed,
    Directive,
    effect,
    inject,
    input,
    type Signal,
    untracked,
} from '@angular/core';
import {MaskitoDirective} from '@maskito/angular';
import {maskitoDate} from '@maskito/kit';
import {WA_IS_MOBILE} from '@ng-web-apis/platform';
import {tuiAsControl, TuiControl, tuiValueTransformerFrom} from '@taiga-ui/cdk/classes';
import {
    DATE_FILLER_LENGTH,
    TUI_FIRST_DAY,
    TUI_LAST_DAY,
    TuiDay,
    TuiDayRange,
    type TuiTime,
} from '@taiga-ui/cdk/date-time';
import {type TuiBooleanHandler} from '@taiga-ui/cdk/types';
import {tuiDirectiveBinding} from '@taiga-ui/cdk/utils/di';
import {tuiInjectElement} from '@taiga-ui/cdk/utils/dom';
import {tuiSetSignal} from '@taiga-ui/cdk/utils/miscellaneous';
import {AbstractTuiCalendar} from '@taiga-ui/core/components/calendar';
import {tuiAsOptionContent} from '@taiga-ui/core/components/data-list';
import {TuiInputDirective, TuiWithInput} from '@taiga-ui/core/components/input';
import {
    tuiInjectAuxiliary,
    TuiWithNativePicker,
} from '@taiga-ui/core/components/textfield';
import {tuiIconEnd} from '@taiga-ui/core/directives/icons';
import {
    type TuiItemsHandlers,
    TuiItemsHandlersDirective,
    TuiItemsHandlersValidator,
} from '@taiga-ui/core/directives/items-handlers';
import {
    TuiDropdownAuto,
    tuiDropdownEnabled,
    TuiDropdownOpen,
} from '@taiga-ui/core/portals/dropdown';
import {TUI_DATE_FORMAT} from '@taiga-ui/core/tokens';
import {TuiSelectOption} from '@taiga-ui/kit/components/select';
import {tuiMaskito} from '@taiga-ui/kit/utils';

import {tuiWithDateFiller} from './date-filler';
import {TUI_INPUT_DATE_OPTIONS, type TuiInputDateOptions} from './input-date.options';

@Directive({
    host: {
        inputmode: 'numeric',
        '[disabled]': 'disabled()',
        '(blur)': 'el.inputMode = "numeric"',
        '(click.capture.stop)': 'onClick()',
        '(input)': 'onValueChange($event.target.value)',
    },
})
export abstract class TuiInputDateBase<
    T extends TuiDay | TuiDayRange | readonly [TuiDay, TuiTime | null],
> extends TuiControl<T | null> {
    public abstract readonly max: Signal<TuiDay>;
    public abstract readonly min: Signal<TuiDay>;

    private readonly calendar = tuiInjectAuxiliary<AbstractTuiCalendar>(
        (x) => x instanceof AbstractTuiCalendar,
    );

    protected readonly options =
        inject<Omit<TuiInputDateOptions, 'valueTransformer'>>(TUI_INPUT_DATE_OPTIONS);

    protected readonly el = tuiInjectElement<HTMLInputElement>();
    protected readonly input = inject(TuiInputDirective);
    protected readonly filler = tuiWithDateFiller();
    protected readonly mobile = inject(WA_IS_MOBILE);
    protected readonly open = inject(TuiDropdownOpen).open;
    protected readonly icon = tuiIconEnd(this.options.icon);
    protected readonly handlers = inject<TuiItemsHandlers<T>>(TuiItemsHandlersDirective);
    protected readonly format = inject(TUI_DATE_FORMAT);
    protected readonly dropdownEnabled = tuiDropdownEnabled(
        computed(() => !this.native && this.interactive()),
    );

    protected readonly identity = tuiDirectiveBinding(
        TuiItemsHandlersDirective,
        'identityMatcher',
        (a: TuiDay, b: TuiDay) => a.daySame(b),
        {},
    );

    protected readonly inputEffect = effect(() => {
        const value = this.input.value();

        if (!value || value !== untracked(() => this.stringify(this.value()))) {
            untracked(() => this.onValueChange(value));
        }
    });

    protected readonly valueEffect = effect(() => {
        const value =
            this.stringify(this.value()) ||
            (this.filler().length === this.el.value.length ? '' : this.el.value);

        this.input.value.set(value);
    });

    protected readonly calendarIn = effect(() => {
        const calendar = this.calendar();

        if (calendar) {
            this.processCalendar(calendar);
            this.el.inputMode = 'none';
        }
    });

    protected readonly calendarOut = effect((onCleanup) => {
        const sub = this.calendar()?.value.subscribe((value) => {
            const changed = value !== this.toCalendarValue(this.value());
            const same = value instanceof TuiDayRange && value.from === value.to;

            if (!changed || same) {
                return;
            }

            if (value) {
                this.setDate(value);
            } else {
                this.onChange(null);
            }
        });

        onCleanup(() => sub?.unsubscribe());
    });

    public readonly native =
        !!inject(TuiWithNativePicker, {optional: true}) && this.mobile;

    protected abstract onValueChange(value: string): void;

    public override writeValue(value: T | null): void {
        const reset = this.control.pristine && this.control.untouched && !value;
        const changed = untracked(() => value !== this.value());

        if (changed || reset) {
            super.writeValue(value);

            untracked(() => this.input.value.set(this.stringify(this.value())));
        }
    }

    public setDate(value: TuiDay | TuiDayRange | readonly TuiDay[]): void {
        this.onChange(value as T);
        this.open.set(false);
        this.el.inputMode = 'none';
    }

    protected processCalendar(calendar: AbstractTuiCalendar): void {
        tuiSetSignal(calendar.value, this.toCalendarValue(this.value()));
        tuiSetSignal(
            calendar.disabledItemHandler,
            this.handlers.disabledItemHandler() as TuiBooleanHandler<
                TuiDay | TuiDayRange
            >,
        );
        tuiSetSignal(calendar.min, this.min());
        tuiSetSignal(calendar.max, this.max());
    }

    protected onClick(): void {
        this.el.inputMode = this.el.inputMode === 'none' ? 'numeric' : this.el.inputMode;

        if (!this.mobile && this.dropdownEnabled()) {
            this.open.update((open) => !open);
        }
    }

    protected stringify(value: T | null): string {
        return value?.toString(this.format().mode, this.format().separator) ?? '';
    }

    private toCalendarValue(value: T | null): TuiDay | TuiDayRange | null {
        return Array.isArray(value)
            ? value[0]
            : // https://github.com/microsoft/TypeScript/issues/17002
              (value as TuiDay | TuiDayRange | null);
    }
}

@Directive({
    selector: 'input[tuiInputDate]',
    providers: [
        tuiAsOptionContent(TuiSelectOption),
        tuiAsControl(TuiInputDateDirective),
        tuiValueTransformerFrom(TUI_INPUT_DATE_OPTIONS),
    ],
    hostDirectives: [
        TuiWithInput,
        TuiDropdownAuto,
        TuiItemsHandlersValidator,
        MaskitoDirective,
    ],
})
export class TuiInputDateDirective extends TuiInputDateBase<TuiDay> {
    public override readonly max = input(this.options.max ?? TUI_LAST_DAY, {
        transform: (max: TuiDay | null | undefined): TuiDay => max ?? TUI_LAST_DAY,
    });

    public override readonly min = input(this.options.min ?? TUI_FIRST_DAY, {
        transform: (min: TuiDay | null | undefined): TuiDay => min ?? TUI_FIRST_DAY,
    });

    protected readonly mask = tuiMaskito(
        computed(() =>
            maskitoDate({
                separator: this.format().separator,
                mode: this.format().mode,
                min: this.min().toLocalNativeDate(),
                max: this.max().toLocalNativeDate(),
            }),
        ),
    );

    protected override onValueChange(value: string): void {
        this.control?.control?.updateValueAndValidity({emitEvent: false});
        this.onChange(
            value.length === DATE_FILLER_LENGTH
                ? TuiDay.normalizeParse(value, this.format().mode)
                : null,
        );
    }
}
