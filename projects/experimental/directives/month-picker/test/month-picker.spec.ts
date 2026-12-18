import {ChangeDetectionStrategy, Component} from '@angular/core';
import {type ComponentFixture, TestBed} from '@angular/core/testing';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {
    TUI_FALSE_HANDLER,
    type TuiBooleanHandler,
    TuiDay,
    TuiDayRange,
    TuiMonth,
    TuiMonthRange,
} from '@taiga-ui/cdk';
import {provideTaiga, TuiRoot} from '@taiga-ui/core';
import {TuiCalendar, TuiMonthPicker} from '@taiga-ui/experimental';
import {TuiInputMonth, TuiInputMonthRange} from '@taiga-ui/kit';

describe('Month picker', () => {
    @Component({
        imports: [
            ReactiveFormsModule,
            TuiCalendar,
            TuiInputMonth,
            TuiInputMonthRange,
            TuiMonthPicker,
            TuiRoot,
        ],
        template: `
            <tui-root>
                <tui-textfield [(open)]="open">
                    @if (range) {
                        <input
                            tuiInputMonthRange
                            [formControl]="months"
                        />
                    } @else {
                        <input
                            tuiInputMonth
                            [formControl]="month"
                        />
                    }
                    <tui-calendar
                        *tuiDropdown
                        new
                        tuiMonthPicker
                        [disabledItemHandler]="disabledItemHandler"
                        [max]="max"
                        [maxLength]="6"
                        [min]="min"
                        [minLength]="3"
                    />
                </tui-textfield>
            </tui-root>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {
        public readonly month = new FormControl(new TuiMonth(2025, 0));
        public readonly months = new FormControl<TuiMonthRange | null>(null);
        public min: TuiDay | null = null;
        public max: TuiDay | null = null;
        public disabledItemHandler: TuiBooleanHandler<TuiMonth> = TUI_FALSE_HANDLER;
        public range = false;
        public open = true;
    }

    let fixture: ComponentFixture<Test>;
    let host: HTMLElement;

    const items = (): NodeListOf<HTMLButtonElement> =>
        host.querySelectorAll('tui-data-grid:not([inert]) button');

    beforeEach(() => {
        TestBed.configureTestingModule({providers: [provideTaiga()]});
        fixture = TestBed.createComponent(Test);
        host = fixture.nativeElement;
    });

    it('follows programmatic changes while the dropdown is open', () => {
        fixture.detectChanges();
        fixture.componentInstance.month.setValue(new TuiMonth(2032, 4));
        fixture.detectChanges();

        expect(host.querySelector('tui-calendar header [tuiLink]')?.textContent).toBe(
            '2032',
        );
        expect(items().item(4).classList).toContain('t-item_active');
    });

    it('includes both boundary months and respects disabled items between them', () => {
        const test = fixture.componentInstance;

        test.min = new TuiDay(2025, 2, 15);
        test.max = new TuiDay(2025, 6, 15);
        test.disabledItemHandler = ({month}) => month === 4;
        fixture.detectChanges();

        expect(items().item(1).disabled).toBe(true);
        expect(items().item(2).disabled).toBe(false);
        expect(items().item(4).disabled).toBe(true);
        expect(items().item(6).disabled).toBe(false);
        expect(items().item(7).disabled).toBe(true);
    });

    it('displays a bound range and emits a month without a textfield', () => {
        @Component({
            imports: [TuiCalendar, TuiMonthPicker, TuiRoot],
            template: `
                <tui-root>
                    <tui-calendar
                        new
                        tuiMonthPicker
                        [value]="value"
                        (monthClick)="selected = $event"
                        (valueChange)="changed = true"
                    />
                </tui-root>
            `,
            changeDetection: ChangeDetectionStrategy.OnPush,
        })
        class Standalone {
            public readonly value = new TuiDayRange(
                new TuiDay(2025, 2, 15),
                new TuiDay(2025, 4, 15),
            );

            public selected: TuiMonth | null = null;
            public changed = false;
        }

        const standalone = TestBed.createComponent(Standalone);

        host = standalone.nativeElement;
        standalone.detectChanges();
        expect(items().item(3).classList).toContain('t-item_active');
        expect(standalone.componentInstance.changed).toBe(false);

        items().item(7).click();
        standalone.detectChanges();
        expect(standalone.componentInstance.selected).toEqual(new TuiMonth(2025, 7));
    });

    it('navigates years without committing and closes on a month pick', () => {
        const test = fixture.componentInstance;

        fixture.detectChanges();
        expect(items()).toHaveLength(12);
        host.querySelector<HTMLButtonElement>('tui-calendar header [tuiLink]')?.click();
        fixture.detectChanges();

        const year = items().item(1);
        const selected = Number(year.textContent);

        year.click();
        fixture.detectChanges();
        expect(test.month.value).toEqual(new TuiMonth(2025, 0));
        expect(test.open).toBe(true);

        items().item(2).click();
        fixture.detectChanges();
        expect(test.month.value).toEqual(new TuiMonth(selected, 2));
        expect(test.open).toBe(false);
    });

    it('stays in month view until both ends of the range are selected', () => {
        const test = fixture.componentInstance;
        const {year} = TuiMonth.currentLocal();

        test.range = true;
        fixture.detectChanges();

        const first = items().item(7);

        first.focus();
        first.click();
        fixture.detectChanges();
        expect(document.activeElement).toBe(first);
        expect(test.months.value).toBeNull();
        expect(test.open).toBe(true);
        expect(host.querySelector('tui-month')).toBeNull();
        expect(items().item(0).disabled).toBe(true);
        expect(items().item(1).disabled).toBe(false);
        expect(items().item(4).disabled).toBe(false);
        expect(items().item(5).disabled).toBe(true);

        items().item(1).click();
        fixture.detectChanges();
        expect(test.months.value).toEqual(
            new TuiMonthRange(new TuiMonth(year, 1), new TuiMonth(year, 7)),
        );
        expect(test.open).toBe(false);
    });

    it('allows picking the same month twice for a single-month range', () => {
        const test = fixture.componentInstance;
        const month = new TuiMonth(TuiMonth.currentLocal().year, 3);

        test.range = true;
        fixture.detectChanges();
        items().item(3).click();
        fixture.detectChanges();
        items().item(3).click();
        fixture.detectChanges();

        expect(test.months.value).toEqual(new TuiMonthRange(month, month));
        expect(test.open).toBe(false);
    });
});
