import {
    ChangeDetectionStrategy,
    Component,
    computed,
    effect,
    inject,
    input,
    linkedSignal,
    model,
    output,
} from '@angular/core';
import {TUI_FALSE_HANDLER} from '@taiga-ui/cdk/constants';
import {
    TUI_FIRST_DAY,
    TUI_LAST_DAY,
    TUI_LAST_DISPLAYED_DAY,
    TuiDay,
    TuiMonth,
} from '@taiga-ui/cdk/date-time';
import {TuiMapperPipe} from '@taiga-ui/cdk/pipes/mapper';
import {type TuiBooleanHandler, type TuiMapper} from '@taiga-ui/cdk/types';
import {tuiInjectIsDestroyed, tuiProvide} from '@taiga-ui/cdk/utils/di';
import {tuiNullableSame} from '@taiga-ui/cdk/utils/miscellaneous';
import {TuiScrollbar} from '@taiga-ui/core/components/scrollbar';
import {tuiAsAuxiliary} from '@taiga-ui/core/tokens';

import {AbstractTuiCalendar} from './calendar';
import {TuiCalendarSheet, type TuiMarkerHandler} from './calendar-sheet.component';
import {TUI_CALENDAR_SHEET_OPTIONS} from './calendar-sheet.options';
import {TuiCalendarSpin} from './calendar-spin.component';
import {TuiCalendarYear} from './calendar-year.component';

@Component({
    selector: 'tui-calendar:not([new]):not([months])',
    imports: [
        TuiCalendarSheet,
        TuiCalendarSpin,
        TuiCalendarYear,
        TuiMapperPipe,
        TuiScrollbar,
    ],
    templateUrl: './calendar.template.html',
    styleUrl: './calendar.style.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [
        tuiAsAuxiliary(TuiCalendar),
        tuiProvide(AbstractTuiCalendar, TuiCalendar),
    ],
    host: {'(mousedown.prevent.zoneless)': '0'},
})
export class TuiCalendar extends AbstractTuiCalendar {
    private readonly isDestroyed = tuiInjectIsDestroyed();

    protected readonly options = inject(TUI_CALENDAR_SHEET_OPTIONS);

    /** @deprecated: service input, do not use */
    public readonly adjustToLimits = input(true);

    /**
     * Year picker is only used for navigation here and must not inherit
     * `disabledItemHandler` for days from `TUI_ITEMS_HANDLERS`
     */
    protected readonly yearDisabledItemHandler: TuiBooleanHandler<number> =
        TUI_FALSE_HANDLER;

    public readonly minViewedMonth = input<TuiMonth | null>(TUI_FIRST_DAY);
    public readonly maxViewedMonth = input<TuiMonth | null>(TUI_LAST_DAY);
    public readonly showAdjacent = input(true);
    public readonly markerHandler = input<TuiMarkerHandler | null>(null);
    public readonly initialView = input<'month' | 'year'>('month');
    public readonly hoveredItem = model<TuiDay | null>(null);
    public readonly dayClick = output<TuiDay>();

    protected readonly computedMinViewedMonth = computed(() => {
        const min = this.min();
        const minViewed = this.minViewedMonth() ?? TUI_FIRST_DAY;

        return minViewed.monthSameOrAfter(min) ? minViewed : min;
    });

    protected readonly computedMaxViewedMonth = computed(() => {
        const max = this.max();
        const maxViewed = this.maxViewedMonth() ?? TUI_LAST_DAY;

        return maxViewed.monthSameOrBefore(max) ? maxViewed : max;
    });

    protected readonly view = linkedSignal(() => this.initialView());

    protected readonly syncMonthFromValue = effect(() => {
        const value = this.value();
        const valid =
            (value instanceof TuiDay && value.daySameOrBefore(TUI_LAST_DISPLAYED_DAY)) ||
            !value;

        if (this.adjustToLimits() && valid) {
            this.month.update(({month, year}) =>
                (value || new TuiDay(year, month, 1)).dayLimit(this.min(), this.max()),
            );
        }
    });

    public onPaginationValueChange(month: TuiMonth): void {
        this.updateViewedMonth(month);
    }

    public onDayClick(day: TuiDay): void {
        this.value.set(day);

        if (!this.isDestroyed()) {
            this.dayClick.emit(day);
        }
    }

    public onHoveredItemChange(day: TuiDay | null): void {
        this.updateHoveredDay(day);
    }

    protected readonly disabledItemHandlerMapper: TuiMapper<
        [TuiBooleanHandler<TuiDay>, TuiDay, TuiDay],
        TuiBooleanHandler<TuiDay>
    > = (disabledItemHandler, min, max) => (item) =>
        item.dayBefore(min) || item.dayAfter(max) || disabledItemHandler(item);

    protected onPickerYearClick(year: number): void {
        this.view.set('month');
        this.updateViewedMonth(new TuiMonth(year, this.month().month));
    }

    private updateViewedMonth(month: TuiMonth): void {
        if (this.month().monthSame(month)) {
            return;
        }

        this.month.set(month);
    }

    private updateHoveredDay(day: TuiDay | null): void {
        if (tuiNullableSame(this.hoveredItem(), day, (a, b) => a.daySame(b))) {
            return;
        }

        this.hoveredItem.set(day);
    }
}
