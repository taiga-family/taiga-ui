import {Directive, effect, inject, untracked} from '@angular/core';
import {TuiDay, TuiDayRange, type TuiMonth, TuiMonthRange} from '@taiga-ui/cdk/date-time';
import {tuiSetSignal} from '@taiga-ui/cdk/utils/miscellaneous';
import {TuiDropdownOpen} from '@taiga-ui/core/portals/dropdown';
import {tuiAsAuxiliary} from '@taiga-ui/core/tokens';
import {TuiCalendarComponent} from '@taiga-ui/experimental/components/calendar';
import {AbstractTuiMonthPicker} from '@taiga-ui/kit/components/calendar-month';

@Directive({
    selector: 'tui-calendar[new][tuiMonthPicker]',
    providers: [tuiAsAuxiliary(TuiMonthPicker)],
    host: {
        '(pointerdown.prevent)': 'dropdown?.nativeElement?.focus({preventScroll: true})',
    },
})
export class TuiMonthPicker extends AbstractTuiMonthPicker {
    protected readonly dropdown = inject(TuiDropdownOpen, {optional: true});
    protected readonly calendar = inject(TuiCalendarComponent);
    protected readonly syncValue = effect(() => {
        const value = this.value();

        if (value !== untracked(this.calendar.value)) {
            this.calendar.value.set(
                value instanceof TuiMonthRange
                    ? new TuiDayRange(toDay(value.from), toDay(value.to))
                    : value && toDay(value),
            );
        }
    });

    protected readonly syncBounds = effect(() => {
        tuiSetSignal(this.calendar.min, toDay(this.min()));
        tuiSetSignal(this.calendar.max, toDay(this.max()));
    });

    constructor() {
        super();

        this.calendar.disabledMonth.set((month) => this.handler()(month));
        this.calendar.view.set('month');
        this.calendar.view.subscribe((view) => {
            if (view === 'day') {
                this.calendar.view.set('month');
                this.monthClick.emit(this.calendar.month());
            }
        });
    }
}

function toDay({year, month}: TuiMonth): TuiDay {
    return new TuiDay(year, month, 1);
}
