import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {TuiDay} from '@taiga-ui/cdk';
import {TuiRoot, TuiTextfield} from '@taiga-ui/core';
import {TuiInputDate, TuiInputDateTime} from '@taiga-ui/kit';

@Component({
    imports: [ReactiveFormsModule, TuiInputDate, TuiInputDateTime, TuiRoot, TuiTextfield],
    template: `
        <tui-root>
            <tui-textfield>
                <label tuiLabel>Date</label>
                <input
                    tuiInputDate
                    [formControl]="date"
                    [max]="max()"
                    [min]="min()"
                />
                <tui-calendar *tuiDropdown />
            </tui-textfield>

            <tui-textfield>
                <label tuiLabel>Date and time</label>
                <input
                    tuiInputDateTime
                    [formControl]="dateTime"
                    [max]="max()"
                    [min]="min()"
                />
                <tui-calendar *tuiDropdown />
            </tui-textfield>
        </tui-root>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
class TestDatePickerLimits {
    protected readonly date = new FormControl();
    protected readonly dateTime = new FormControl();

    public readonly min = input<TuiDay | null>(null);
    public readonly max = input<TuiDay | null>(null);
}

describe('Date picker opening month', () => {
    for (const control of ['InputDate', 'InputDateTime']) {
        const selector = `[tui${control}]`;

        it(`${control} opens at a past maximum with an empty value`, () => {
            cy.mount(TestDatePickerLimits, {
                componentProperties: {max: new TuiDay(2020, 5, 15)},
            });

            cy.get(selector).should('have.value', '').click();
            cy.contains('[automation-id="tui-calendar__pagination"]', /June\s+2020/);
        });

        it(`${control} opens at a future minimum with an empty value`, () => {
            cy.mount(TestDatePickerLimits, {
                componentProperties: {min: new TuiDay(2090, 8, 15)},
            });

            cy.get(selector).should('have.value', '').click();
            cy.contains('[automation-id="tui-calendar__pagination"]', /September\s+2090/);
        });
    }
});
