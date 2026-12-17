import {computed, Directive, inject, input, output} from '@angular/core';
import {TUI_FALSE_HANDLER} from '@taiga-ui/cdk/constants';
import {
    TUI_FIRST_DAY,
    TUI_LAST_DAY,
    TuiMonth,
    TuiMonthRange,
} from '@taiga-ui/cdk/date-time';
import {type TuiBooleanHandler} from '@taiga-ui/cdk/types';

import {TUI_CALENDAR_MONTH_OPTIONS} from './calendar-month.options';

@Directive()
export abstract class AbstractTuiMonthPicker {
    protected readonly isRangePicking = computed((value = this.value()) =>
        this.options.rangeMode
            ? value instanceof TuiMonth
            : value instanceof TuiMonthRange && value.isSingleMonth,
    );

    public readonly options = {...inject(TUI_CALENDAR_MONTH_OPTIONS)};
    public readonly value = input<TuiMonth | TuiMonthRange | null>(null);
    public readonly monthClick = output<TuiMonth>();
    public readonly minLength = input<number | null>(null);
    public readonly maxLength = input<number | null>(null);
    public readonly disabledItemHandler =
        input<TuiBooleanHandler<TuiMonth>>(TUI_FALSE_HANDLER);

    public readonly min = input(TUI_FIRST_DAY, {
        transform: (x: TuiMonth | null) => x ?? TUI_FIRST_DAY,
    });

    public readonly max = input(TUI_LAST_DAY, {
        transform: (x: TuiMonth | null) => x ?? TUI_LAST_DAY,
    });

    public readonly first = computed((value = this.value()) =>
        value instanceof TuiMonthRange ? value.from : value,
    );

    public readonly handler = computed<TuiBooleanHandler<TuiMonth>>(() => {
        const from = this.isRangePicking() && this.first();
        const min = this.min();
        const max = this.max();
        const minLength = this.minLength() ?? 0;
        const maxLength = this.maxLength() || Infinity;
        const disabled = this.disabledItemHandler();

        return (month) => {
            const length = from ? Math.abs(TuiMonth.lengthBetween(from, month)) : 0;

            return (
                (length > 0 && (length < minLength || length > maxLength)) ||
                month.monthBefore(min) ||
                month.monthAfter(max) ||
                disabled(month)
            );
        };
    });
}
