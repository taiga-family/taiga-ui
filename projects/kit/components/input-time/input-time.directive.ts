import {computed, Directive, effect, inject, input, untracked} from '@angular/core';
import {MaskitoDirective} from '@maskito/angular';
import {type MaskitoOptions} from '@maskito/core';
import {
    maskitoAddOnFocusPlugin,
    maskitoCaretGuard,
    maskitoParseTime,
    maskitoRemoveOnBlurPlugin,
    maskitoSelectionChangeHandler,
    maskitoStringifyTime,
    maskitoTime,
    type MaskitoTimeMode,
    type MaskitoTimeParams,
} from '@maskito/kit';
import {WA_IS_MOBILE} from '@ng-web-apis/platform';
import {tuiAsControl, TuiControl, tuiValueTransformerFrom} from '@taiga-ui/cdk/classes';
import {TuiTime} from '@taiga-ui/cdk/date-time';
import {tuiDirectiveBinding} from '@taiga-ui/cdk/utils/di';
import {tuiSetSignal} from '@taiga-ui/cdk/utils/miscellaneous';
import {tuiAsOptionContent} from '@taiga-ui/core/components/data-list';
import {TuiInputDirective, TuiWithInput} from '@taiga-ui/core/components/input';
import {
    tuiAsTextfieldAccessor,
    tuiSyncAuxiliary,
    type TuiTextfieldAccessor,
    TuiTextfieldComponent,
    TuiWithNativePicker,
} from '@taiga-ui/core/components/textfield';
import {tuiIconEnd} from '@taiga-ui/core/directives/icons';
import {
    TuiDropdownDirective,
    tuiDropdownEnabled,
    TuiDropdownOpen,
} from '@taiga-ui/core/portals/dropdown';
import {TuiSelectOption} from '@taiga-ui/kit/components/select';
import {TUI_TIME_FORMAT} from '@taiga-ui/kit/tokens';
import {tuiMaskito} from '@taiga-ui/kit/utils';

import {TUI_INPUT_TIME_OPTIONS} from './input-time.options';
import {tuiInjectTimeFiller} from './time-filler';
import {AbstractTuiTimePicker} from './time-picker';

@Directive({
    selector: 'input[tuiInputTime]',
    providers: [
        tuiAsControl(TuiInputTimeDirective),
        tuiAsTextfieldAccessor(TuiInputTimeDirective),
        tuiValueTransformerFrom(TUI_INPUT_TIME_OPTIONS),
        tuiAsOptionContent(TuiSelectOption),
    ],
    hostDirectives: [TuiWithInput, MaskitoDirective],
    host: {
        inputmode: 'numeric',
        '[disabled]': 'disabled()',
        '(blur)': 'onBlur($event.target.value)',
        '(click)': 'toggle()',
        '(input)': 'onInput($event.target.value)',
    },
})
export class TuiInputTimeDirective
    extends TuiControl<TuiTime | null>
    implements TuiTextfieldAccessor<TuiTime | null>
{
    private readonly input = inject(TuiInputDirective);
    private readonly dropdown = inject(TuiDropdownDirective);
    private readonly open = inject(TuiDropdownOpen).open;
    private readonly options = inject(TUI_INPUT_TIME_OPTIONS);
    private readonly format = inject(TUI_TIME_FORMAT);
    private readonly timeFiller = tuiInjectTimeFiller(computed(() => this.timeMode()));
    private readonly params = computed<Required<MaskitoTimeParams>>(() => ({
        ...this.options,
        ...this.format(),
        mode: this.timeMode(),
        step: this.interactive() && !this.dropdown.content() ? 1 : 0,
        prefix: this.prefix(),
        postfix: this.postfix(),
        locale: '', // TODO: add to public API
    }));

    protected readonly icon = tuiIconEnd(this.options.icon);
    protected readonly mask = tuiMaskito(computed(() => this.computeMask(this.params())));
    protected readonly dropdownEnabled = tuiDropdownEnabled(
        computed(() => !this.native && this.interactive()),
    );

    protected readonly filler = tuiDirectiveBinding(
        TuiTextfieldComponent,
        'filler',
        computed(() => (this.postfix() ? '' : `${this.prefix()}${this.timeFiller()}`)),
        {},
    );

    protected readonly timePicker = tuiSyncAuxiliary(
        AbstractTuiTimePicker,
        (picker, listen) => {
            const value = this.value();

            tuiSetSignal(picker.mode, this.timeMode());
            listen(picker.value, (time) => {
                const next = this.findNearestTime(time);

                if (next.valueOf() !== this.value()?.valueOf()) {
                    this.setValue(next);
                }
            });

            if (value && value.valueOf() !== picker.value().valueOf()) {
                picker.value.set(value);
            }
        },
    );

    protected readonly inputEffect = effect(() => {
        const value = this.input.value();

        if (!value || value !== untracked(() => this.stringify(this.value()))) {
            untracked(() => this.onInput(value));
        }
    });

    public readonly accept = input<readonly TuiTime[]>([]);
    public readonly timeMode = input<MaskitoTimeMode>(this.options.mode, {alias: 'mode'});
    public readonly prefix = input('');
    public readonly postfix = input('');
    public readonly native =
        !!inject(TuiWithNativePicker, {optional: true}) && inject(WA_IS_MOBILE);

    public setValue(value: TuiTime | null): void {
        this.onChange(value);

        if (value) {
            this.input.value.set(this.stringify(value));
        } else {
            this.input.setValue(value);
        }

        if (!value && this.dropdownEnabled()) {
            this.open.set(true);
        }
    }

    public override writeValue(value: TuiTime | null): void {
        const reset = this.control.pristine && this.control.untouched && !value;
        const changed = untracked(() => value !== this.value());

        if (changed || reset) {
            super.writeValue(value);
            untracked(() => this.input.value.set(this.stringify(this.value())));
        }
    }

    protected onInput(valueWithAffixes: string): void {
        const value = valueWithAffixes
            .replace(this.prefix(), '')
            .replace(this.postfix(), '');

        const time = this.isComplete(value)
            ? this.findNearestTime(this.parse(value))
            : null;

        this.control?.control?.updateValueAndValidity({emitEvent: false});
        this.onChange(time);

        if (time) {
            this.input.value.set(this.stringify(time));
        }
    }

    protected toggle(): void {
        this.open.update((x) => !x);
    }

    protected onBlur(valueWithAffixes: string): void {
        const value = valueWithAffixes
            .replace(this.prefix(), '')
            .replace(this.postfix(), '');

        if (value && !this.value()) {
            this.control?.control?.updateValueAndValidity({emitEvent: false});
            this.setValue(this.findNearestTime(this.parse(value)));
        }
    }

    private computeMask(params: Required<MaskitoTimeParams>): MaskitoOptions {
        const options = maskitoTime(params);
        const {mode, prefix, postfix, dayPeriod} = params;
        const {length} = maskitoStringifyTime(0, {
            ...params,
            // TODO(v6): delete `replace()`
            mode: mode.replace(' AA', '') as MaskitoTimeMode,
            dayPeriod: ['', ''],
        });

        const inputModeSwitchPlugin = maskitoSelectionChangeHandler((element) => {
            element.inputMode = element.selectionStart! >= length ? 'text' : 'numeric';
        });

        const caretGuardPlugin = maskitoCaretGuard((value) => [
            prefix.length,
            value.length - postfix.length,
        ]);

        return {
            ...options,
            plugins: options.plugins.concat(
                caretGuardPlugin,
                maskitoAddOnFocusPlugin(`${prefix}${postfix}`),
                maskitoRemoveOnBlurPlugin(`${prefix}${postfix}`),
                mode.includes('AA') || dayPeriod.some(Boolean)
                    ? inputModeSwitchPlugin
                    : [],
            ),
        };
    }

    private findNearestTime(value: TuiTime): TuiTime {
        return this.accept().reduce(
            (previous, current) =>
                Math.abs(current.valueOf() - value.valueOf()) <
                Math.abs(previous.valueOf() - value.valueOf())
                    ? current
                    : previous,
            this.accept()[0] ?? value,
        );
    }

    private isComplete(value: string): boolean {
        return value.length === maskitoStringifyTime(0, this.params()).length;
    }

    private parse(value: string): TuiTime {
        return TuiTime.fromAbsoluteMilliseconds(maskitoParseTime(value, this.params()));
    }

    private stringify(time: TuiTime | null): string {
        const value = time
            ? maskitoStringifyTime(time.toAbsoluteMilliseconds(), this.params())
            : '';

        return `${this.prefix()}${value}${this.postfix()}`;
    }
}
