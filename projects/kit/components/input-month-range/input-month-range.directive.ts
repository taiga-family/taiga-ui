import {Directive, effect, inject, linkedSignal} from '@angular/core';
import {tuiAsControl, TuiControl, tuiValueTransformerFrom} from '@taiga-ui/cdk/classes';
import {
    RANGE_SEPARATOR_CHAR,
    type TuiMonth,
    TuiMonthRange,
} from '@taiga-ui/cdk/date-time';
import {tuiSetSignal} from '@taiga-ui/cdk/utils/miscellaneous';
import {TuiInputDirective, TuiWithInput} from '@taiga-ui/core/components/input';
import {TuiSelectLike, tuiSyncAuxiliary} from '@taiga-ui/core/components/textfield';
import {tuiIconEnd} from '@taiga-ui/core/directives/icons';
import {
    TuiDropdownAuto,
    tuiDropdownEnabled,
    TuiDropdownOpen,
} from '@taiga-ui/core/portals/dropdown';
import {TUI_MONTHS} from '@taiga-ui/core/tokens';
import {AbstractTuiMonthPicker} from '@taiga-ui/kit/components/calendar-month';

import {TUI_INPUT_MONTH_RANGE_OPTIONS} from './input-month-range.options';

@Directive({
    selector: 'input[tuiInputMonthRange]',
    providers: [
        tuiAsControl(TuiInputMonthRangeDirective),
        tuiValueTransformerFrom(TUI_INPUT_MONTH_RANGE_OPTIONS),
    ],
    hostDirectives: [TuiWithInput, TuiSelectLike, TuiDropdownAuto],
    host: {
        '[disabled]': 'disabled()',
        '(input)': '$event.inputType?.includes("delete") && clear()',
    },
})
export class TuiInputMonthRangeDirective extends TuiControl<TuiMonthRange | null> {
    private readonly input = inject(TuiInputDirective);
    private readonly months = inject(TUI_MONTHS);
    private readonly open = inject(TuiDropdownOpen).open;
    private readonly intermediate = linkedSignal<TuiMonth | null>(
        () => this.value() && null,
    );

    protected readonly icon = tuiIconEnd(inject(TUI_INPUT_MONTH_RANGE_OPTIONS).icon);
    protected readonly dropdownEnabled = tuiDropdownEnabled(this.interactive);
    protected readonly valueEffect = effect(() => {
        const value = this.value();
        const months = this.months();
        const format = ({month, formattedYear}: TuiMonth): string =>
            `${months[month] ?? ''} ${formattedYear}`;

        this.input.value.set(
            value
                ? `${format(value.from)}${RANGE_SEPARATOR_CHAR}${format(value.to)}`
                : '',
        );
    });

    protected readonly calendar = tuiSyncAuxiliary(
        AbstractTuiMonthPicker,
        (calendar, listen) => {
            calendar.options.rangeMode = true;
            tuiSetSignal(calendar.value, this.intermediate() ?? this.value());
            listen(calendar.monthClick, (month) => {
                const intermediate = this.intermediate();

                if (intermediate) {
                    this.onChange(TuiMonthRange.sort(intermediate, month));
                    this.open.set(false);
                } else {
                    this.intermediate.set(month);
                }
            });
        },
    );

    protected clear(): void {
        this.onChange(null);
        this.open.set(true);
    }
}
