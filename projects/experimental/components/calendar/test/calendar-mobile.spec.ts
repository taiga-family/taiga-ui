import {TestBed} from '@angular/core/testing';
import {By} from '@angular/platform-browser';
import {type TuiContext, TuiDay, TuiDayRange, TuiMonth} from '@taiga-ui/cdk';
import {provideTaiga, TuiRoot} from '@taiga-ui/core';
import {
    TuiCalendarMobileComponent,
    TuiMonthComponent,
    TuiScrollWheel,
} from '@taiga-ui/experimental';

describe('CalendarMobile', () => {
    const {scrollTo} = HTMLElement.prototype;

    function getCurrentHeader(calendar: HTMLElement): Element | undefined {
        const headers = calendar.querySelectorAll('.t-header');

        return headers[Math.floor(headers.length / 2)];
    }

    beforeAll(() => {
        HTMLElement.prototype.scrollTo = jest.fn();
    });

    afterAll(() => {
        HTMLElement.prototype.scrollTo = scrollTo;
    });

    beforeEach(() => {
        TestBed.configureTestingModule({providers: [provideTaiga()]});
        TestBed.createComponent(TuiRoot).detectChanges();
    });

    it('reuses buffered months on scroll and updates them when the base month changes', () => {
        const fixture = TestBed.createComponent(TuiCalendarMobileComponent);

        fixture.componentRef.setInput('month', new TuiMonth(2025, 11));
        fixture.detectChanges();

        const wheel = fixture.debugElement.query(By.directive(TuiScrollWheel));
        const {month} = wheel
            .query(By.directive(TuiMonthComponent))
            .injector.get(TuiMonthComponent);

        const initial = month();

        wheel.injector.get(TuiScrollWheel).index.set(1);
        fixture.detectChanges();

        expect(month()).toBe(initial);

        fixture.componentRef.setInput('month', new TuiMonth(2026, 0));
        fixture.detectChanges();
        expect(month()).toEqual(initial.append({month: 1}));
    });

    it('opens the visible year and jumps to a picked month without selecting a day', () => {
        const fixture = TestBed.createComponent(TuiCalendarMobileComponent);
        const calendar: HTMLElement = fixture.nativeElement;
        const december = new TuiDay(2025, 11, 31);
        const change = jest.fn();

        fixture.componentInstance.view.subscribe(change);
        fixture.componentRef.setInput('value', december);
        fixture.detectChanges();

        const wheel = fixture.debugElement
            .query(By.directive(TuiScrollWheel))
            .injector.get(TuiScrollWheel);

        wheel.index.update((index) => index + 1);
        fixture.detectChanges();

        const button = calendar.querySelector<HTMLButtonElement>(
            'tui-scroll-wheel > button',
        );

        expect(button?.textContent?.trim()).toBe('2026');
        button?.click();
        fixture.detectChanges();

        const year = getCurrentHeader(calendar);
        const months = year?.nextElementSibling?.querySelectorAll('button');

        expect(calendar.querySelector('tui-month')).toBeNull();
        expect(year?.textContent?.trim()).toBe('2026');
        expect(months).toHaveLength(12);
        expect(months?.[9]?.textContent?.trim()).toBe('October');
        months?.[9]?.click();
        fixture.detectChanges();

        expect(change.mock.calls).toEqual([['month'], ['day']]);
        expect(getCurrentHeader(calendar)?.textContent?.trim()).toBe('October');
        expect(fixture.componentInstance.month()).toEqual(new TuiMonth(2026, 9));
        expect(fixture.componentInstance.value()).toBe(december);
    });

    it('renders custom month content and restores localized names when cleared', () => {
        const fixture = TestBed.createComponent(TuiCalendarMobileComponent);
        const calendar: HTMLElement = fixture.nativeElement;
        const content = ({$implicit}: TuiContext<TuiMonth>): string => $implicit.toJSON();

        fixture.componentRef.setInput('month', new TuiMonth(2026, 0));
        fixture.componentRef.setInput('view', 'month');
        fixture.componentRef.setInput('contentMonth', content);
        fixture.detectChanges();

        const grid = getCurrentHeader(calendar)?.nextElementSibling;

        expect(grid?.firstElementChild?.textContent?.trim()).toBe('2026-01');
        expect(grid?.lastElementChild?.textContent?.trim()).toBe('2026-12');

        fixture.componentRef.setInput('contentMonth', undefined);
        fixture.detectChanges();
        expect(grid?.firstElementChild?.textContent?.trim()).toBe('January');
    });

    it('updates the month grid when the disabled month handler changes', () => {
        const fixture = TestBed.createComponent(TuiCalendarMobileComponent);
        const calendar: HTMLElement = fixture.nativeElement;

        fixture.componentRef.setInput('view', 'month');
        fixture.detectChanges();

        const months =
            getCurrentHeader(calendar)?.nextElementSibling?.querySelectorAll('button');

        expect(months?.[0]?.disabled).toBe(false);
        fixture.componentInstance.disabledMonth.set(({month}) => month === 0);
        fixture.detectChanges();
        expect(months?.[0]?.disabled).toBe(true);
        expect(months?.[1]?.disabled).toBe(false);
    });

    it('highlights each selected month once across years in multi mode', () => {
        const fixture = TestBed.createComponent(TuiCalendarMobileComponent);
        const calendar: HTMLElement = fixture.nativeElement;
        const days = [
            new TuiDay(2025, 11, 1),
            new TuiDay(2025, 11, 31),
            new TuiDay(2026, 1, 5),
        ];

        fixture.componentRef.setInput('mode', 'multi');
        fixture.componentRef.setInput('view', 'month');
        fixture.componentRef.setInput('value', days);
        fixture.detectChanges();

        const selected = calendar.querySelectorAll<HTMLButtonElement>('.t-item_active');

        expect(Array.from(selected, (month) => month.textContent?.trim())).toEqual([
            'December',
            'February',
        ]);
        selected[1]?.click();
        fixture.detectChanges();
        expect(fixture.componentInstance.month()).toEqual(new TuiMonth(2026, 1));
        expect(fixture.componentInstance.value()).toBe(days);
    });

    it('opens directly in month view and clamps whole-month shortcuts to the range limits', () => {
        const fixture = TestBed.createComponent(TuiCalendarMobileComponent);
        const calendar: HTMLElement = fixture.nativeElement;
        const from = new TuiDay(2025, 11, 20);
        const to = new TuiDay(2026, 0, 5);
        const range = new TuiDayRange(from, to);

        fixture.componentRef.setInput('mode', 'range');
        fixture.componentRef.setInput('view', 'month');
        fixture.componentRef.setInput('min', from);
        fixture.componentRef.setInput('max', to);
        fixture.componentRef.setInput('value', range);
        fixture.detectChanges();

        const months = calendar.querySelectorAll<HTMLButtonElement>(
            'tui-data-grid button:enabled',
        );

        expect(Array.from(months, (month) => month.textContent?.trim())).toEqual([
            'December',
            'January',
        ]);
        expect(calendar.querySelectorAll('.t-item_active')).toHaveLength(2);
        months[1]?.click();
        fixture.detectChanges();
        expect(fixture.componentInstance.value()).toBe(range);
        expect(fixture.componentInstance.month()).toEqual(new TuiMonth(2026, 0));

        const headers = calendar.querySelectorAll<HTMLButtonElement>(
            '.t-header button:enabled',
        );

        expect(headers).toHaveLength(2);
        headers[0]?.click();
        fixture.detectChanges();
        expect(fixture.componentInstance.value()).toEqual(
            new TuiDayRange(from, new TuiDay(2025, 11, 31)),
        );
        headers[1]?.click();
        fixture.detectChanges();
        expect(fixture.componentInstance.value()).toEqual(
            new TuiDayRange(new TuiDay(2026, 0, 1), to),
        );
    });
});
