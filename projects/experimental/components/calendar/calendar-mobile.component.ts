import {ChangeDetectionStrategy, Component, model, signal} from '@angular/core';
import {tuiDateClamp, TuiDay, TuiDayRange, type TuiMonth} from '@taiga-ui/cdk/date-time';
import {TuiFilterPipe} from '@taiga-ui/cdk/pipes/filter';
import {TuiMapperPipe} from '@taiga-ui/cdk/pipes/mapper';
import {tuiProvide} from '@taiga-ui/cdk/utils/di';
import {TuiButton, tuiButtonOptionsProvider} from '@taiga-ui/core/components/button';
import {AbstractTuiCalendar} from '@taiga-ui/core/components/calendar';
import {tuiTextfieldOptionsProvider} from '@taiga-ui/core/components/textfield';
import {tuiAsAuxiliary} from '@taiga-ui/core/tokens';
import {TuiDataGrid} from '@taiga-ui/experimental/components/data-grid';
import {TuiMonthComponent} from '@taiga-ui/experimental/components/month';
import {TuiScrollWheel} from '@taiga-ui/experimental/components/scroll-wheel';

import {TuiCalendarHeader} from './calendar-header.component';
import {TuiDatePicker} from './date-picker';

/**
 * @deprecated: work in progress, do not use!
 */
@Component({
    selector: 'tui-calendar-mobile',
    imports: [
        TuiButton,
        TuiCalendarHeader,
        TuiDataGrid,
        TuiFilterPipe,
        TuiMapperPipe,
        TuiMonthComponent,
        TuiScrollWheel,
    ],
    templateUrl: './calendar-mobile.component.html',
    styleUrl: './calendar-mobile.component.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [
        tuiAsAuxiliary(TuiCalendarMobileComponent),
        tuiProvide(AbstractTuiCalendar, TuiCalendarMobileComponent),
        tuiButtonOptionsProvider({size: 'm', appearance: 'secondary-grayscale'}),
        tuiTextfieldOptionsProvider({size: signal('m'), cleaner: signal(false)}),
    ],
})
export class TuiCalendarMobileComponent<
    T extends 'multi' | 'range' | 'single',
> extends TuiDatePicker<T> {
    private ready = false;

    public readonly view = model<'day' | 'month'>('day');

    protected override updateMonth(day?: TuiDay | null): void {
        if (!this.ready) {
            super.updateMonth(day);
            this.ready = true;
        }
    }

    protected toggleView(month: TuiMonth): void {
        this.month.set(month);
        this.view.update((view) => (view === 'day' ? 'month' : 'day'));
    }

    protected setMonth({year, month}: TuiMonth): void {
        this.value.set(
            new TuiDayRange(
                tuiDateClamp(new TuiDay(year, month, 1), this.min(), this.max()),
                tuiDateClamp(
                    new TuiDay(year, month, 1).append({month: 1, day: -1}),
                    this.min(),
                    this.max(),
                ),
            ) as any,
        );
    }
}
