import {computed, Directive, effect, inject, input} from '@angular/core';
import {MaskitoDirective} from '@maskito/angular';
import {maskitoNumber} from '@maskito/kit';
import {tuiAsControl, TuiControl, tuiValueTransformerFrom} from '@taiga-ui/cdk/classes';
import {TUI_FIRST_DAY, TUI_LAST_DAY} from '@taiga-ui/cdk/date-time';
import {tuiSetSignal} from '@taiga-ui/cdk/utils/miscellaneous';
import {TuiCalendarYear} from '@taiga-ui/core/components/calendar';
import {TuiInputDirective, TuiWithInput} from '@taiga-ui/core/components/input';
import {tuiSyncAuxiliary} from '@taiga-ui/core/components/textfield';
import {tuiIconEnd} from '@taiga-ui/core/directives/icons';
import {
    TuiDropdownAuto,
    tuiDropdownEnabled,
    TuiDropdownOpen,
} from '@taiga-ui/core/portals/dropdown';
import {tuiMaskito} from '@taiga-ui/kit/utils';

import {TUI_INPUT_YEAR_OPTIONS} from './input-year.options';

@Directive({
    selector: 'input[tuiInputYear]',
    providers: [
        tuiAsControl(TuiInputYearDirective),
        tuiValueTransformerFrom(TUI_INPUT_YEAR_OPTIONS),
    ],
    hostDirectives: [TuiWithInput, MaskitoDirective, TuiDropdownAuto],
    host: {
        inputmode: 'numeric',
        maxlength: '4',
        '[disabled]': 'disabled()',
        '(click)': 'toggle()',
        '(input)': 'onInput($event.target.value)',
    },
})
export class TuiInputYearDirective extends TuiControl<number | null> {
    private readonly options = inject(TUI_INPUT_YEAR_OPTIONS);
    private readonly input = inject(TuiInputDirective);
    private readonly open = inject(TuiDropdownOpen).open;

    protected readonly dropdownEnabled = tuiDropdownEnabled(this.interactive);
    protected readonly icon = tuiIconEnd(this.options.icon);

    /**
     * TODO: move to [value]="value()" after update to Angular 17+
     * something wrong with change detection on host binding
     */
    protected readonly valueEffect = effect(() =>
        this.input.value.set(this.value()?.toString() ?? ''),
    );

    protected readonly mask = tuiMaskito(
        computed(() =>
            maskitoNumber({
                min: this.min(),
                max: this.max(),
                thousandSeparator: '',
            }),
        ),
    );

    protected readonly calendar = tuiSyncAuxiliary(
        TuiCalendarYear,
        (calendar, listen) => {
            const value = this.value();

            tuiSetSignal(calendar.initialItem, value ?? calendar.initialItem());
            tuiSetSignal(calendar.value, value);
            tuiSetSignal(calendar.min, this.min());
            tuiSetSignal(calendar.max, this.max());
            listen(calendar.yearClick, (year) => {
                this.onChange(year);
                this.open.set(false);
            });
        },
    );

    public readonly min = input((this.options.min ?? TUI_FIRST_DAY).year, {
        transform: (min: number | undefined) =>
            min ?? (this.options.min ?? TUI_FIRST_DAY).year,
    });

    public readonly max = input((this.options.max ?? TUI_LAST_DAY).year, {
        transform: (max: number | undefined) =>
            max ?? (this.options.max ?? TUI_LAST_DAY).year,
    });

    protected toggle(): void {
        if (this.interactive()) {
            this.open.update((x) => !x);
        }
    }

    protected onInput(raw: string): void {
        const value = Number(raw);

        if (!raw || Number.isNaN(value)) {
            this.onChange(null);

            return;
        }

        if (value >= this.min() && value <= this.max()) {
            this.onChange(value);
        }
    }
}
