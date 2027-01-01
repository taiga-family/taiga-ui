import {
    ChangeDetectionStrategy,
    Component,
    type DebugElement,
    viewChild,
} from '@angular/core';
import {type ComponentFixture, TestBed} from '@angular/core/testing';
import {By} from '@angular/platform-browser';
import {
    TUI_LAST_DAY,
    TuiDay,
    type TuiDayLike,
    TuiDayRange,
    TuiMonth,
    TuiYear,
} from '@taiga-ui/cdk';
import {provideTaiga, type TuiMarkerHandler} from '@taiga-ui/core';
import {
    TuiCalendarRange,
    tuiCreateDefaultDayRangePeriods,
    TuiDayRangePeriod,
} from '@taiga-ui/kit';
import {TuiPageObject} from '@taiga-ui/testing';

describe('rangeCalendarComponent', () => {
    @Component({
        imports: [TuiCalendarRange],
        template: `
            <tui-calendar-range
                [defaultViewedMonth]="defaultViewedMonth"
                [items]="items"
                [markerHandler]="markerHandler"
                [max]="max"
                [maxLength]="maxLength"
                [min]="min"
                [minLength]="minLength"
                [(month)]="month"
                [(value)]="value"
            />
        `,
        // eslint-disable-next-line @angular-eslint/prefer-on-push-component-change-detection
        changeDetection: ChangeDetectionStrategy.Default,
    })
    class Test {
        public readonly component = viewChild.required(TuiCalendarRange);
        public items: readonly TuiDayRangePeriod[] = [];
        public min = new TuiDay(1900, 0, 1);
        public max = TUI_LAST_DAY;
        public minLength: TuiDayLike | null = null;
        public maxLength: TuiDayLike | null = null;
        public value: TuiDayRange | null = null;
        public defaultViewedMonth = TuiMonth.currentLocal();
        public markerHandler: TuiMarkerHandler | null = null;
        public month = TuiMonth.currentLocal();
    }

    let fixture: ComponentFixture<Test>;
    let testComponent: Test;
    let pageObject: TuiPageObject<Test>;
    let component: TuiCalendarRange;

    beforeEach(async () => {
        TestBed.configureTestingModule({
            imports: [Test],
            providers: [provideTaiga()],
        });

        await TestBed.compileComponents();

        fixture = TestBed.createComponent(Test);
        pageObject = new TuiPageObject(fixture);

        testComponent = fixture.componentInstance;
        fixture.detectChanges();

        component = testComponent.component();

        await fixture.whenStable();
        fixture.detectChanges();
    });

    it('showing two calendars if items is an empty array', () => {
        testComponent.items = [];
        fixture.detectChanges();

        expect(fixture.debugElement.queryAll(By.css('tui-calendar')).length).toBe(2);
    });

    describe('points', () => {
        beforeEach(() => {
            testComponent.items = tuiCreateDefaultDayRangePeriods();
            fixture.detectChanges();
        });

        it('if there are items - one calendar with a menu is shown, and 2 calendars are hidden', () => {
            expect(getCalendar()).not.toBeNull();
        });

        it('default items from generator', () => {
            const items = getItems();

            expect(items.length).toBe(7);
        });

        it('if the value fit any range, appropriate range is checked', () => {
            const today = TuiDay.currentLocal();

            testComponent.value = new TuiDayRange(today, today);
            fixture.detectChanges();

            const items = getItems();

            expect(getAriaChecked(items[1])).toBe('true');
        });

        it('if the value does not fit any range, "Other date..." is checked', () => {
            expect(getAriaChecked(getItems()[6])).toBe('true');
        });

        it('if the value does not fit the range, the range is not checked', () => {
            expect(getAriaChecked(getItems()[5])).toBe('false');
        });

        it('does not render checkmark icons for presets', () => {
            const today = TuiDay.currentLocal();

            testComponent.value = new TuiDayRange(today, today);
            fixture.detectChanges();

            expect(
                getItems().filter((item) =>
                    pageObject.getByAutomationId('tui-calendar-range__checkmark', item),
                ).length,
            ).toBe(0);
        });

        it('interval selection takes into account min / max', () => {
            const today = TuiDay.currentLocal();
            const startOfMonth = today.append({day: 1 - today.day});
            const startOfLastMonth = startOfMonth.append({month: -1});
            const min = startOfLastMonth.append({day: 15});

            testComponent.min = min;
            fixture.detectChanges();

            const item = component.items()[5];

            if (item) {
                component['onItemSelect'](item);
            }

            fixture.detectChanges();

            expect(
                testComponent.value?.daySame(
                    new TuiDayRange(min, startOfMonth.append({day: -1})),
                ),
            ).toBe(true);
        });

        it('intervals that are completely outside min and max are not displayed', () => {
            const today = TuiDay.currentLocal();

            testComponent.min = TuiDay.currentLocal().append({
                day: -TuiMonth.getMonthDaysCount(
                    today.month,
                    TuiYear.isLeapYear(today.year),
                ),
            });
            testComponent.max = TuiDay.currentLocal().append({day: -1});
            fixture.detectChanges();

            const items = getItems().map((item) => item.nativeElement.textContent.trim());

            expect(items.some((item) => item === 'Yesterday')).toBe(true);
            expect(items.some((item) => item === 'Today')).toBe(false);
        });

        it('when redefining intervals, the list always contains "Other date..."', () => {
            const august = new TuiDayRange(
                new TuiDay(1944, 7, 1),
                new TuiDay(1944, 7, 31),
            );

            const title = 'In August 44th';

            testComponent.items = [new TuiDayRangePeriod(august, title)];
            fixture.detectChanges();

            const items = getItems();

            expect(items.length).toBe(2);
            expect(items[0]?.nativeElement.textContent.trim()).toBe(title);
            expect(items[1]?.nativeElement.textContent.trim()).toBe('Other date...');
        });

        it('when redefining intervals, displays appropriate checkbox', () => {
            const today = TuiDay.currentLocal();
            const previousMonth = today.append({month: -1});
            const title = 'New interval';
            const item = component.items()[0];

            if (item) {
                component['onItemSelect'](item);
            }

            fixture.detectChanges();

            testComponent.items = [
                new TuiDayRangePeriod(new TuiDayRange(previousMonth, today), title),
                ...testComponent.items,
            ];
            fixture.detectChanges();

            const items = getItems();

            expect(items[0]?.nativeElement.textContent.trim()).toBe(title);
            expect(getAriaChecked(items[0])).toBe('false');
            expect(getAriaChecked(items[1])).toBe('true');
        });

        it('if there are ranges with same range dates, displays appropriate checked state when switching between them', () => {
            const today = TuiDay.currentLocal();
            const previousMonth = today.append({month: -1});

            testComponent.items = [
                new TuiDayRangePeriod(new TuiDayRange(previousMonth, today), '1'),
                new TuiDayRangePeriod(new TuiDayRange(previousMonth, today), '2'),
            ];

            fixture.detectChanges();

            const item = component.items()[1];

            if (item) {
                component['onItemSelect'](item);
            }

            fixture.detectChanges();

            const items = getItems();

            expect(getAriaChecked(items[0])).toBe('false');
            expect(getAriaChecked(items[1])).toBe('true');
        });

        it('show item if it matches with minLength and maxLength', () => {
            const today = TuiDay.currentLocal();
            const length = {day: 1};
            const title = 'Период';

            testComponent.minLength = length;
            testComponent.maxLength = length;

            testComponent.items = [
                new TuiDayRangePeriod(new TuiDayRange(today, today), title),
            ];

            fixture.detectChanges();

            expect(getItems()[0]?.nativeElement.textContent.trim()).toBe(title);
        });

        it('should update selectedActivePeriod after onItemSelect', () => {
            const item = component.items()[1];

            if (item) {
                component['onItemSelect'](item);
            }

            expect(testComponent.component()?.selectedActivePeriod?.toString()).toBe(
                'Today',
            );
        });

        it('should set item before updating value', () => {
            const itemChangeSpy = jest.spyOn(testComponent.component().item, 'set');
            const valueSetSpy = jest.spyOn(testComponent.component().value, 'set');
            const item = component.items()[1];

            if (item) {
                component['onItemSelect'](item);
            }

            const itemChangeOrder = itemChangeSpy.mock.invocationCallOrder[0] || 0;
            const valueSetOrder = valueSetSpy.mock.invocationCallOrder[0] || 0;

            expect(itemChangeOrder).toBeLessThan(valueSetOrder);
        });

        it('when min later than current month, defaultViewedMonth is next month after min', () => {
            const minDate = TuiDay.currentLocal().append({month: 3});

            testComponent.min = minDate;
            fixture.detectChanges();

            component.ngOnInit();
            fixture.detectChanges();

            expect(component.month()).toEqual(minDate);
        });

        it('when max and items not empty, defaultViewedMonth is max', () => {
            const maxDate = TuiDay.currentLocal();

            testComponent.max = maxDate;
            fixture.detectChanges();

            component.ngOnInit();
            fixture.detectChanges();

            expect(component.month().monthSame(maxDate)).toBe(true);
        });

        it('isItemActive returns true when value is set to today after being changed to yesterday', () => {
            const today = TuiDay.currentLocal();
            const yesterday = today.append({day: -1});

            testComponent.value = new TuiDayRange(today, today);
            fixture.detectChanges();

            expect(
                component['isItemActive'](
                    new TuiDayRangePeriod(new TuiDayRange(today, today), 'Today'),
                ),
            ).toBe(true);

            testComponent.value = new TuiDayRange(yesterday, yesterday);
            fixture.detectChanges();

            expect(
                component['isItemActive'](
                    new TuiDayRangePeriod(new TuiDayRange(today, today), 'Today'),
                ),
            ).toBe(false);

            testComponent.value = new TuiDayRange(today, today);
            fixture.detectChanges();

            expect(
                component['isItemActive'](
                    new TuiDayRangePeriod(new TuiDayRange(today, today), 'Today'),
                ),
            ).toBe(true);
        });
    });

    describe('defaultViewedMonth updating', () => {
        beforeEach(() => {
            testComponent.items = [];
            fixture.detectChanges();
        });

        const defaultMonth = TuiMonth.currentLocal();
        const updatedMonth = defaultMonth.append({year: 1});

        it('if other input updates after defaultViewedMonth was updated, new viewed months do not change', () => {
            testComponent.defaultViewedMonth = updatedMonth;
            fixture.detectChanges();

            testComponent.markerHandler = (day: TuiDay) =>
                day.day % 2 === 0 ? ['first'] : ['second'];
            fixture.detectChanges();

            expect(component.month().toString()).toBe(updatedMonth.toString());
        });

        it('if value not selected, updating defaultViewedMonth change viewed months', () => {
            testComponent.defaultViewedMonth = updatedMonth;
            fixture.detectChanges();

            expect(component.month().toString()).toBe(updatedMonth.toString());
        });

        it('if value selected, updating defaultViewedMonth do not change viewed month', () => {
            const newValue = TuiDay.currentLocal().append({month: 2});

            testComponent.value = new TuiDayRange(newValue, newValue);
            fixture.detectChanges();

            testComponent.defaultViewedMonth = updatedMonth;
            fixture.detectChanges();

            expect(component.month().toString()).toBe(newValue.toString());
        });

        it('if value selected is visible within the current view, month does not change', () => {
            const newValue = TuiDay.currentLocal().append({month: 1});

            testComponent.value = new TuiDayRange(newValue, newValue);
            fixture.detectChanges();

            expect(component.month().toString()).toBe(defaultMonth.toString());
        });

        it('if value selected, updating defaultViewedMonth via chevron change viewed month', () => {
            testComponent.value = new TuiDayRange(
                TuiDay.currentLocal().append({month: 1}),
                TuiDay.currentLocal().append({month: 1}),
            );
            fixture.detectChanges();

            component.month.set(updatedMonth);
            fixture.detectChanges();

            expect(component.month().toString()).toBe(updatedMonth.toString());
        });
    });

    describe('month change', () => {
        beforeEach(() => {
            testComponent.items = [];
            fixture.detectChanges();
        });

        it('append month by forward chevron', () => {
            const month = TuiMonth.currentLocal();

            clickNextMonth();

            expect(testComponent.month.monthSame(month.append({month: 1}))).toBe(true);
        });

        it('reduce month by back chevron', () => {
            const month = TuiMonth.currentLocal();

            clickPreviousMonth();

            expect(testComponent.month.monthSame(month.append({month: -1}))).toBe(true);
        });

        it('use month from value', () => {
            const day = TuiDay.currentLocal().append({month: 5});

            testComponent.value = new TuiDayRange(day, day);
            fixture.detectChanges();

            expect(testComponent.month.monthSame(day)).toBe(true);
        });
    });

    function getCalendar(): DebugElement | null {
        return pageObject.getByAutomationId('tui-calendar-range__calendar');
    }

    function getAriaChecked(item: DebugElement | undefined): string | null {
        return item?.nativeElement.getAttribute('aria-checked') ?? null;
    }

    function getItems(): DebugElement[] {
        return pageObject.getAllByAutomationId('tui-calendar-range__menu__item');
    }

    function clickPreviousMonth(): void {
        pageObject
            .getAllByAutomationId('tui-spin-button__left')[0]!
            .nativeElement.click();
        fixture.detectChanges();
    }

    function clickNextMonth(): void {
        pageObject
            .getAllByAutomationId('tui-spin-button__right')[1]!
            .nativeElement.click();
        fixture.detectChanges();
    }
});
