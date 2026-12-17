import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {TuiDay, TuiDayRange, TuiMonth} from '@taiga-ui/cdk';
import {TuiRoot, TuiTextfield} from '@taiga-ui/core';
import {TuiCalendar} from '@taiga-ui/experimental';
import {TuiInputDateRange} from '@taiga-ui/kit';

@Component({
    imports: [ReactiveFormsModule, TuiCalendar, TuiInputDateRange, TuiRoot, TuiTextfield],
    template: `
        <tui-root>
            <tui-textfield>
                <label tuiLabel>Date range</label>
                <input
                    tuiInputDateRange
                    [formControl]="control"
                    [max]="max"
                    [min]="min"
                />
                <tui-calendar
                    *tuiDropdown
                    mode="range"
                    new
                    [months]="2"
                />
            </tui-textfield>
        </tui-root>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
class TestCalendarMultiDropdown {
    protected readonly min = new TuiDay(2019, 11, 1);
    protected readonly max = new TuiDay(2020, 5, 30);

    public readonly control = new FormControl<TuiDayRange | null>(null);
}

@Component({
    imports: [TuiCalendar, TuiRoot],
    template: `
        <tui-root>
            <tui-calendar
                mode="range"
                new
                [max]="max"
                [min]="min"
                [month]="month()"
                [months]="3"
            />
        </tui-root>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
class TestCalendarMulti {
    protected readonly min = new TuiDay(2025, 11, 1);
    protected readonly max = new TuiDay(2026, 6, 31);

    public readonly month = input(new TuiMonth(2026, 2));
}

describe('CalendarMulti', () => {
    const expectTitles = (...titles: string[]): void => {
        cy.get('tui-calendar header > [tuiLink]').should(($buttons) => {
            expect($buttons.toArray().map(({textContent}) => textContent)).to.deep.equal(
                titles,
            );
        });
    };

    it('enables both chevrons one month away from the start', () => {
        cy.viewport(1100, 700);
        cy.mount(TestCalendarMulti, {
            componentProperties: {month: new TuiMonth(2025, 11)},
        });

        cy.get('tui-calendar .t-chevron').first().should('be.disabled');
        cy.get('tui-calendar .t-chevron').last().click();
        cy.get('tui-calendar .t-chevron:enabled').should('have.length', 2);
        expectTitles('January 2026', 'February 2026', 'March 2026');
    });

    it('aligns the final page to the maximum supplied by the date range dropdown', () => {
        cy.viewport(1100, 700);
        cy.mount(TestCalendarMultiDropdown);

        cy.get('[tuiInputDateRange]').click();
        cy.get('tui-calendar .t-chevron').last().should('be.disabled');
        expectTitles('May 2020', 'June 2020');
    });

    it('reveals the start of an updated range after scrolling by one month', () => {
        const start = new TuiDay(2019, 11, 1);

        cy.viewport(1100, 700);
        cy.mount(TestCalendarMultiDropdown).then(({component}) => {
            component.control.setValue(new TuiDayRange(start, start));
            cy.get('[tuiInputDateRange]').click();
            cy.get('tui-calendar .t-chevron').first().as('prev').should('be.disabled');
            cy.get('tui-calendar .t-chevron').last().click();
            cy.get('@prev')
                .should('be.enabled')
                .then(() => {
                    component.control.setValue(
                        new TuiDayRange(start, start.append({day: 1})),
                    );
                });
            cy.get('@prev').should('be.disabled');
        });
    });

    it('opens on a full final slide when the opening month is after the maximum', () => {
        cy.viewport(1100, 700);
        cy.mount(TestCalendarMulti, {
            componentProperties: {month: new TuiMonth(2026, 8)},
        });

        cy.get('tui-calendar .t-chevron').last().should('be.disabled');
        expectTitles('May 2026', 'June 2026', 'July 2026');
    });

    it('keeps the last partial slide visible when starting a range in the maximum month', () => {
        cy.viewport(1100, 700);
        cy.mount(TestCalendarMulti);

        cy.get('tui-carousel').should(([carousel]) => {
            expect(carousel?.clientHeight).to.be.greaterThan(0);
            expect(carousel?.scrollLeft).to.equal(carousel?.clientWidth);
        });
        cy.get('tui-carousel').then(([carousel]) => {
            carousel?.scrollTo({left: carousel.scrollWidth, top: 0});
        });
        cy.get('tui-calendar .t-chevron').last().should('be.disabled');

        const lastSlide = 'tui-carousel .t-item:last-of-type';

        expectTitles('June 2026', 'July 2026', 'August 2026');
        cy.get(`${lastSlide} tui-month`)
            .last()
            .find('.t-day:not(.t-day_adjacent):not(:disabled)')
            .should('not.exist');
        cy.get(`${lastSlide} tui-month`)
            .eq(1)
            .find('.t-day:not(.t-day_adjacent):enabled')
            .first()
            .click();

        cy.get('tui-carousel').should(([carousel]) => {
            expect(carousel?.scrollLeft).to.equal(carousel?.clientWidth);
        });
        expectTitles('June 2026', 'July 2026', 'August 2026');
    });
});
