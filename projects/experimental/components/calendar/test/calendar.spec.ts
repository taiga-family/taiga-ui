import {type DebugElement} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {By} from '@angular/platform-browser';
import {TuiDay, TuiDayRange, TuiMonth} from '@taiga-ui/cdk';
import {provideTaiga, TuiRoot} from '@taiga-ui/core';
import {TuiCalendarComponent} from '@taiga-ui/experimental';

describe('Calendar', () => {
    const getButtons = (calendar: HTMLElement): NodeListOf<HTMLButtonElement> =>
        calendar.querySelectorAll('header > [tuiLink]');

    const getTitles = (calendar: HTMLElement): string[] =>
        Array.from(getButtons(calendar), (button) => button.textContent ?? '');

    const getGridButtons = (calendar: HTMLElement): NodeListOf<HTMLButtonElement> =>
        calendar.querySelectorAll('tui-data-grid:not([inert]) button');

    const showMonth = (grid: DebugElement): void => {
        grid.nativeElement.dispatchEvent(new Event('animationstart'));
        grid.triggerEventHandler('waIntersectionObservee', [
            {isIntersecting: true, target: grid.nativeElement},
        ]);
    };

    beforeEach(() => {
        TestBed.configureTestingModule({providers: [provideTaiga()]});
        TestBed.createComponent(TuiRoot).detectChanges();
    });

    it('shows one fixed header button per month in day view and one for the picker', () => {
        const fixture = TestBed.createComponent(TuiCalendarComponent);
        const calendar: HTMLElement = fixture.nativeElement;

        fixture.detectChanges();
        expect(getTitles(calendar)).toHaveLength(1);

        fixture.componentRef.setInput('months', 2);
        fixture.detectChanges();
        expect(getTitles(calendar)).toHaveLength(2);
        expect(calendar.querySelector('tui-carousel [tuiLink]')).toBeNull();
        expect(calendar.querySelectorAll('header > [tuiIconButton]')).toHaveLength(2);

        fixture.componentInstance.view.set('month');
        fixture.detectChanges();
        expect(getTitles(calendar)).toHaveLength(1);
    });

    it('shows and opens the correct year for each month across a year boundary', () => {
        const fixture = TestBed.createComponent(TuiCalendarComponent);
        const calendar: HTMLElement = fixture.nativeElement;
        const december = new TuiDay(999, 11, 1);

        fixture.componentRef.setInput('months', 2);
        fixture.componentRef.setInput('min', december);
        fixture.componentRef.setInput('max', new TuiDay(1000, 0, 31));
        fixture.componentRef.setInput('value', december);
        fixture.detectChanges();

        expect(getTitles(calendar)).toEqual(['December 0999', 'January 1000']);

        getButtons(calendar)[1]?.click();
        fixture.detectChanges();
        expect(getTitles(calendar)).toEqual(['1000']);
    });

    it.each([
        {months: 2, slot: 1, pick: 4},
        {months: 3, slot: 0, pick: 4},
        {months: 3, slot: 1, pick: 3},
        {months: 3, slot: 2, pick: 3},
        {months: 3, slot: 2, pick: 0, expected: 0},
        {months: 3, slot: 1, pick: 6, expected: 2},
    ])(
        'positions month $pick picked from slot $slot of $months',
        ({months, slot, pick, expected = slot}) => {
            const fixture = TestBed.createComponent(TuiCalendarComponent);
            const calendar: HTMLElement = fixture.nativeElement;
            const january = new TuiDay(2025, 0, 1);

            fixture.componentRef.setInput('months', months);
            fixture.componentRef.setInput('min', january);
            fixture.componentRef.setInput('max', new TuiDay(2025, 6, 31));
            fixture.componentRef.setInput('value', january);
            fixture.detectChanges();

            getButtons(calendar)[slot]?.click();
            fixture.detectChanges();

            const items = getGridButtons(calendar);
            const title = items[pick]?.textContent?.trim();

            items[pick]?.click();
            fixture.detectChanges();

            expect(fixture.componentInstance.month().month).toBe(pick);
            expect(getTitles(calendar)[expected]).toBe(`${title} 2025`);
        },
    );

    it('pages the month picker by year and highlights the range on both pages', () => {
        const fixture = TestBed.createComponent(TuiCalendarComponent);
        const calendar: HTMLElement = fixture.nativeElement;
        const december = new TuiDay(2025, 11, 1);

        fixture.componentRef.setInput('min', december);
        fixture.componentRef.setInput('max', december.append({month: 2}));
        fixture.componentRef.setInput(
            'value',
            new TuiDayRange(december, december.append({month: 1})),
        );
        fixture.componentRef.setInput('view', 'month');
        fixture.detectChanges();

        const [prev, next] = calendar.querySelectorAll<HTMLButtonElement>('.t-chevron');

        expect(prev?.disabled).toBe(true);
        expect(getGridButtons(calendar)[11]?.matches('.t-item_active')).toBe(true);
        fixture.debugElement
            .query(By.css('tui-carousel'))
            .triggerEventHandler('indexChange', 2026);
        fixture.detectChanges();

        expect(getTitles(calendar)).toEqual(['2026']);
        expect(prev?.disabled).toBe(false);
        expect(next?.disabled).toBe(true);
        expect(getGridButtons(calendar)[0]?.matches('.t-item_active')).toBe(true);
        expect(getGridButtons(calendar)[2]?.disabled).toBe(true);

        getGridButtons(calendar)[1]?.click();
        fixture.detectChanges();
        expect(getTitles(calendar)).toEqual(['February 2026']);
    });

    it('shows a decade with one adjacent year on each side', () => {
        const fixture = TestBed.createComponent(TuiCalendarComponent);
        const calendar: HTMLElement = fixture.nativeElement;

        fixture.componentRef.setInput('min', new TuiDay(2020, 0, 1));
        fixture.componentRef.setInput('max', new TuiDay(2030, 11, 31));
        fixture.componentRef.setInput('month', new TuiMonth(2029, 0));
        fixture.componentRef.setInput('view', 'year');
        fixture.detectChanges();

        const [prev, next] = calendar.querySelectorAll<HTMLButtonElement>('.t-chevron');

        expect(getTitles(calendar)).toEqual(['2020-2029']);
        expect(
            Array.from(getGridButtons(calendar), (button) => Number(button.textContent)),
        ).toEqual(Array.from({length: 12}, (_, index) => 2019 + index));
        expect(getGridButtons(calendar)[0]?.disabled).toBe(true);
        expect(prev?.disabled).toBe(true);
        expect(next?.disabled).toBe(false);

        getGridButtons(calendar)[11]?.click();
        fixture.detectChanges();
        expect(getTitles(calendar)).toEqual(['2030']);

        getButtons(calendar)[0]?.click();
        fixture.detectChanges();
        expect(getTitles(calendar)).toEqual(['2030-2039']);
        expect(getGridButtons(calendar)[0]?.textContent?.trim()).toBe('2029');
        expect(getGridButtons(calendar)[11]?.disabled).toBe(true);
        expect(prev?.disabled).toBe(false);
        expect(next?.disabled).toBe(true);
    });

    it('keeps the third slot through the year picker and clears it after the pick', () => {
        const fixture = TestBed.createComponent(TuiCalendarComponent);
        const calendar: HTMLElement = fixture.nativeElement;
        const january = new TuiDay(2025, 0, 1);

        fixture.componentRef.setInput('months', 3);
        fixture.componentRef.setInput('min', january);
        fixture.componentRef.setInput('value', january);
        fixture.detectChanges();

        getButtons(calendar)[2]?.click();
        fixture.detectChanges();
        getButtons(calendar)[0]?.click();
        fixture.detectChanges();

        Array.from(getGridButtons(calendar))
            .find((button) => button.textContent?.trim() === '2027')
            ?.click();
        fixture.detectChanges();
        expect(getTitles(calendar)).toEqual(['2027']);

        getGridButtons(calendar)[0]?.click();
        fixture.detectChanges();
        expect(getTitles(calendar)).toEqual([
            'November 2026',
            'December 2026',
            'January 2027',
        ]);

        fixture.componentRef.setInput('view', 'month');
        fixture.detectChanges();
        getGridButtons(calendar)[3]?.click();
        fixture.detectChanges();
        expect(getTitles(calendar)).toEqual(['April 2027', 'May 2027', 'June 2027']);
    });

    it('aligns to the maximum when picked and back to the minimum on value change', () => {
        const fixture = TestBed.createComponent(TuiCalendarComponent);
        const calendar: HTMLElement = fixture.nativeElement;
        const january = new TuiDay(2025, 0, 1);

        fixture.componentRef.setInput('months', 3);
        fixture.componentRef.setInput('min', january);
        fixture.componentRef.setInput('max', new TuiDay(2025, 6, 31));
        fixture.componentRef.setInput('value', january);
        fixture.componentInstance.view.set('month');
        fixture.detectChanges();

        getGridButtons(calendar)[6]?.click();
        fixture.detectChanges();
        expect(getTitles(calendar)).toEqual(['May 2025', 'June 2025', 'July 2025']);

        fixture.componentInstance.value.set(january.append({day: 1}));
        fixture.detectChanges();
        expect(getTitles(calendar)).toEqual([
            'January 2025',
            'February 2025',
            'March 2025',
        ]);
    });

    it('realigns on month input changes and keeps the alignment while scrolling', () => {
        const fixture = TestBed.createComponent(TuiCalendarComponent);
        const calendar: HTMLElement = fixture.nativeElement;
        const january = new TuiMonth(2025, 0);
        const jump = (month: number): string[] => {
            fixture.componentRef.setInput('month', january.append({month}));
            fixture.detectChanges();

            return getTitles(calendar);
        };

        fixture.componentRef.setInput('months', 3);
        fixture.componentRef.setInput('min', new TuiDay(2025, 0, 1));
        fixture.componentRef.setInput('max', new TuiDay(2025, 6, 31));
        expect(jump(0)[0]).toBe('January 2025');
        expect(jump(6)).toEqual(['May 2025', 'June 2025', 'July 2025']);

        fixture.debugElement
            .query(By.css('tui-carousel'))
            .triggerEventHandler('indexChange', 1);
        fixture.detectChanges();
        expect(getTitles(calendar)[0]).toBe('February 2025');
        expect(jump(0)[0]).toBe('January 2025');
    });

    it('previews a single month during a drag and restores the title when dragging back', () => {
        const fixture = TestBed.createComponent(TuiCalendarComponent);
        const calendar: HTMLElement = fixture.nativeElement;
        const december = new TuiDay(2025, 11, 1);

        fixture.componentRef.setInput('min', december);
        fixture.componentRef.setInput('value', december);
        fixture.detectChanges();

        const {month} = fixture.componentInstance;
        const change = jest.fn();
        const grids = fixture.debugElement.queryAll(By.css('tui-month'));

        month.subscribe(change);
        showMonth(grids[1]!);
        fixture.detectChanges();
        expect(getTitles(calendar)).toEqual(['January 2026']);
        expect(month().month).toBe(11);

        showMonth(grids[0]!);
        fixture.detectChanges();
        expect(getTitles(calendar)).toEqual(['December 2025']);
        getButtons(calendar)[0]?.click();
        expect(change).not.toHaveBeenCalled();
    });

    it('updates the same buttons after scrolling one month without changing pages', () => {
        const fixture = TestBed.createComponent(TuiCalendarComponent);
        const calendar: HTMLElement = fixture.nativeElement;
        const november = new TuiDay(2025, 10, 1);

        fixture.componentRef.setInput('months', 2);
        fixture.componentRef.setInput('min', november);
        fixture.componentRef.setInput('value', november);
        fixture.detectChanges();

        const buttons = getButtons(calendar);
        const grids = fixture.debugElement.queryAll(By.css('tui-month'));
        const prev = calendar.querySelector<HTMLButtonElement>('.t-chevron');

        showMonth(grids[0]!);
        fixture.detectChanges();
        expect(getTitles(calendar)).toEqual(['November 2025', 'December 2025']);
        expect(prev?.disabled).toBe(true);

        grids.slice(1, 3).reverse().forEach(showMonth);
        grids[0]?.triggerEventHandler('waIntersectionObservee', [
            {isIntersecting: false},
        ]);
        fixture.detectChanges();
        expect(getTitles(calendar)).toEqual(['December 2025', 'January 2026']);
        expect(prev?.disabled).toBe(false);
        expect(getButtons(calendar)[0]).toBe(buttons[0]);

        buttons[1]?.click();
        fixture.detectChanges();
        expect(getTitles(calendar)).toEqual(['2026']);
    });

    it('keeps both limits visible when the allowed range is shorter than the row', () => {
        const fixture = TestBed.createComponent(TuiCalendarComponent);
        const calendar: HTMLElement = fixture.nativeElement;
        const october = new TuiDay(2025, 9, 1);

        fixture.componentRef.setInput('months', 3);
        fixture.componentRef.setInput('min', october);
        fixture.componentRef.setInput('max', new TuiDay(2025, 10, 30));
        fixture.componentRef.setInput('value', october);
        fixture.detectChanges();

        const titles = getButtons(calendar);

        expect(titles[1]?.disabled).toBe(false);
        expect(titles[2]?.disabled).toBe(true);

        titles[1]?.click();
        fixture.detectChanges();
        getGridButtons(calendar)[9]?.click();
        fixture.detectChanges();

        expect(getTitles(calendar)).toEqual([
            'September 2025',
            'October 2025',
            'November 2025',
        ]);
        expect(getButtons(calendar)[0]?.disabled).toBe(true);
        expect(getButtons(calendar)[2]?.disabled).toBe(false);

        fixture.debugElement.queryAll(By.css('tui-month')).forEach(showMonth);
        fixture.detectChanges();
        expect(calendar.querySelectorAll('.t-chevron:disabled')).toHaveLength(2);
    });

    it('selects a range backwards across visible months without moving the calendar', () => {
        const fixture = TestBed.createComponent(TuiCalendarComponent);
        const calendar: HTMLElement = fixture.nativeElement;
        const december = new TuiDay(2025, 11, 31);
        const january = december.append({day: 1});

        fixture.componentRef.setInput('mode', 'range');
        fixture.componentRef.setInput('months', 2);
        fixture.componentRef.setInput('min', december);
        fixture.componentRef.setInput('max', january);
        fixture.componentRef.setInput('month', december);
        fixture.detectChanges();
        fixture.debugElement.queryAll(By.css('tui-month')).forEach(showMonth);
        fixture.detectChanges();

        const change = jest.fn();
        const days = calendar.querySelectorAll<HTMLButtonElement>(
            '.t-day:not(.t-day_adjacent):enabled',
        );

        expect(days).toHaveLength(2);
        fixture.componentInstance.month.subscribe(change);
        days[1]?.click();
        fixture.detectChanges();
        days[0]?.click();
        fixture.detectChanges();

        expect(fixture.componentInstance.value()).toEqual(
            new TuiDayRange(december, january),
        );
        expect(days[0]?.dataset.range).toBe('start');
        expect(days[1]?.dataset.range).toBe('end');
        expect(change).not.toHaveBeenCalled();
    });

    it('replaces the month grid and forgets its visibility after a jump', () => {
        const fixture = TestBed.createComponent(TuiCalendarComponent);
        const {month, value} = fixture.componentInstance;
        const january = new TuiDay(2025, 0, 1);

        fixture.componentRef.setInput('months', 2);
        fixture.componentRef.setInput('min', january);
        value.set(january);
        fixture.detectChanges();

        const grid = fixture.debugElement.query(By.css('tui-month'));

        showMonth(grid);
        value.set(january.append({month: 6}));
        fixture.detectChanges();
        expect(fixture.nativeElement.contains(grid.nativeElement)).toBe(false);

        value.set(january);
        fixture.detectChanges();
        expect(month().month).toBe(0);
    });

    it('keeps visible months when adding a third month', () => {
        const fixture = TestBed.createComponent(TuiCalendarComponent);
        const january = new TuiDay(2025, 0, 1);

        fixture.componentRef.setInput('months', 2);
        fixture.componentRef.setInput('min', january);
        fixture.componentRef.setInput('value', january);
        fixture.detectChanges();

        const grid = fixture.debugElement.query(By.css('tui-month'));

        showMonth(grid);
        fixture.componentRef.setInput('months', 3);
        fixture.detectChanges();

        expect(fixture.nativeElement.contains(grid.nativeElement)).toBe(true);
        expect(fixture.nativeElement.querySelector('.t-chevron').disabled).toBe(true);
    });

    it.each([
        {input: 'view', next: 'month', initial: 'day'},
        {input: 'months', next: 1, initial: 2},
    ])('forgets removed months on a change to $input', ({input, next, initial}) => {
        const fixture = TestBed.createComponent(TuiCalendarComponent);
        const {month, value} = fixture.componentInstance;
        const january = new TuiDay(2025, 0, 1);

        fixture.componentRef.setInput('months', 2);
        fixture.componentRef.setInput('min', january);
        value.set(january.append({month: 1}));
        fixture.detectChanges();

        const grid = fixture.debugElement.query(By.css('tui-month'));

        showMonth(grid);
        value.set(january);
        fixture.detectChanges();
        expect(month().month).toBe(1);

        fixture.componentRef.setInput(input, next);
        fixture.detectChanges();
        fixture.componentRef.setInput(input, initial);
        fixture.detectChanges();
        value.set(january.append({day: 1}));
        fixture.detectChanges();
        expect(month().month).toBe(0);
    });
});
