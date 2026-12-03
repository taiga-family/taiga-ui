import {ChangeDetectionStrategy, Component, Directive, ViewChild} from '@angular/core';
import {type ComponentFixture, TestBed} from '@angular/core/testing';
import {TuiDay, TuiMonth, TuiMonthRange, TuiYear} from '@taiga-ui/cdk';
import {TuiWithItemsHandlers} from '@taiga-ui/core';
import {NG_EVENT_PLUGINS} from '@taiga-ui/event-plugins';
import {TuiCalendarMonth} from '@taiga-ui/kit';

const TODAY = TuiDay.currentLocal();

@Directive({
    standalone: true,
    selector: '[handlers]',
    hostDirectives: [TuiWithItemsHandlers],
})
class Handlers {}

describe('CalendarMonth', () => {
    @Component({
        standalone: true,
        imports: [Handlers, TuiCalendarMonth],
        template: `
            <div
                handlers
                [disabledItemHandler]="monthHandler"
            >
                <tui-calendar-month
                    [disabledItemHandler]="disabledItemHandler"
                    [max]="max"
                    [min]="min"
                    [value]="value"
                    [(year)]="year"
                />
            </div>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {
        @ViewChild(TuiCalendarMonth, {static: true})
        public component!: TuiCalendarMonth;

        public year = new TuiYear(TODAY.year);

        public min = TODAY.append({year: -2});
        public max = TODAY.append({year: 2});
        public value = TODAY;
        public month = TuiMonth.currentLocal();
        public disabledItemHandler = (item: TuiMonth): boolean => item.month === 10;
        public readonly monthHandler = (item: TuiMonth): boolean =>
            item.monthSame(new TuiMonth(item.year, 10));
    }

    let fixture: ComponentFixture<Test>;
    let testComponent: Test;
    let component: TuiCalendarMonth;

    beforeEach(async () => {
        TestBed.configureTestingModule({
            imports: [Test],
            providers: [NG_EVENT_PLUGINS],
        });
        await TestBed.compileComponents();
        fixture = TestBed.createComponent(Test);
        testComponent = fixture.componentInstance;
        component = testComponent.component;
        fixture.detectChanges();
    });

    describe('getItemRange', () => {
        it('returns null if no value', () => {
            const month = new TuiMonth(TODAY.year, 7);

            component.value.set(null);

            expect(component.getItemRange(month)).toBeNull();
        });

        it('returns active if value is single month choice', () => {
            const month = new TuiMonth(TODAY.year, 7);

            component.value.set(month);

            expect(component.getItemRange(month)).toBe('active');
        });

        it('returns start if item is start of range', () => {
            const month = new TuiMonth(TODAY.year, 7);

            component.value.set(new TuiMonthRange(month, month.append({month: 2})));

            expect(component.getItemRange(month)).toBe('start');
        });

        it('returns end if item is start of range', () => {
            const month = new TuiMonth(TODAY.year, 7);

            component.value.set(new TuiMonthRange(month.append({month: -2}), month));

            expect(component.getItemRange(month)).toBe('end');
        });

        it('returns end if hovered item before item', () => {
            const month = new TuiMonth(TODAY.year, 7);

            component.value.set(new TuiMonthRange(month, month));
            component.hoveredItem = new TuiMonth(TODAY.year, 4);

            expect(component.getItemRange(month)).toBe('end');
        });
    });

    describe('year change', () => {
        it('renders year picker despite inherited disabledItemHandler typed for months', () => {
            fixture.nativeElement
                .querySelector('[automation-id="tui-calendar-month__active-year"]')
                .click();
            fixture.detectChanges();

            const cells = [
                ...fixture.nativeElement.querySelectorAll(
                    '[automation-id="tui-calendar-year__cell"]',
                ),
            ];

            expect(cells.map((cell) => cell.textContent.trim())).toContain(
                String(TODAY.year),
            );
        });

        it('append year by onNextYear', () => {
            const year = new TuiYear(TODAY.year);

            component.year = year;

            component.onNextYear();

            expect(component.year.year).toBe(year.year + 1);
            expect(testComponent.year.year).toBe(year.year + 1);
        });

        it('reduce year by onPreviousYear', () => {
            const year = new TuiYear(TODAY.year);

            component.year = year;

            component.onPreviousYear();

            expect(component.year.year).toBe(year.year - 1);
            expect(testComponent.year.year).toBe(year.year - 1);
        });
    });
});
