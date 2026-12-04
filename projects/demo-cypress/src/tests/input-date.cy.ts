import {ChangeDetectionStrategy, Component} from '@angular/core';
import {FormControl, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {TuiDay} from '@taiga-ui/cdk';
import {TuiRoot, TuiTextfield} from '@taiga-ui/core';
import {TuiInputDate} from '@taiga-ui/kit';
import {
    TUI_INPUT_DATE_LOCATORS,
    TUI_TEXTFIELD_LOCATORS,
} from '@taiga-ui/testing/locators';

@Component({
    imports: [FormsModule, ReactiveFormsModule, TuiInputDate, TuiRoot, TuiTextfield],
    template: `
        <tui-root>
            <tui-textfield>
                <label tuiLabel>Choose a date</label>
                <input
                    tuiInputDate
                    [formControl]="control"
                />
                <tui-calendar *tuiDropdown />
            </tui-textfield>

            <button
                id="reset"
                type="button"
                (click)="control.reset()"
            >
                reset
            </button>
        </tui-root>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestInputDate {
    protected readonly control = new FormControl(new TuiDay(2017, 0, 15));
}

describe('InputDate', () => {
    beforeEach(() => cy.mount(TestInputDate));

    it('clear textfield value on resetting form control', () => {
        cy.get('#reset').click();

        cy.get(TUI_INPUT_DATE_LOCATORS.INPUT).should('have.value', '');
    });

    it('click on cleaner', () => {
        cy.get(TUI_TEXTFIELD_LOCATORS.CLEANER).click();

        cy.get(TUI_INPUT_DATE_LOCATORS.INPUT).should('have.value', '');
    });

    it('backspace should remove last character', () => {
        cy.get(TUI_INPUT_DATE_LOCATORS.INPUT).type('15.01.2017').type('{backspace}');

        cy.get(TUI_INPUT_DATE_LOCATORS.INPUT).should('have.value', '15.01.201');
    });

    it('allows to enter year < 1900 for unset `[min]` limit', () => {
        cy.get(TUI_INPUT_DATE_LOCATORS.INPUT)
            .clear()
            .type('2751703')
            .should('have.value', '27.05.1703');
    });
});
