import {ChangeDetectionStrategy, Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {TuiRoot, TuiTextfield} from '@taiga-ui/core';
import {TuiInputNumber} from '@taiga-ui/kit';
import {
    TUI_INPUT_NUMBER_LOCATORS,
    TUI_TEXTFIELD_LOCATORS,
} from '@taiga-ui/testing/locators';

describe('InputNumber | Form control is patched with empty string', () => {
    @Component({
        imports: [FormsModule, TuiInputNumber, TuiRoot, TuiTextfield],
        template: `
            <tui-root>
                <tui-textfield>
                    <label tuiLabel>Label</label>
                    <input
                        tuiInputNumber
                        [(ngModel)]="value"
                    />
                </tui-textfield>

                <br />

                <button
                    id="42"
                    type="button"
                    (click)="value = 42"
                >
                    Click me to set "42"
                </button>
                <button
                    id="null"
                    type="button"
                    (click)="value = null"
                >
                    Click me to set "null"
                </button>
            </tui-root>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {
        protected value: number | null = null;
    }

    beforeEach(() => {
        cy.mount(Test);
        cy.get(TUI_INPUT_NUMBER_LOCATORS.INPUT).as('textfield');
        cy.get('@textfield').type('123');
    });

    it('Patch value with not-empty value', () => {
        cy.get('#42').click();

        cy.get('@textfield').should('have.value', '42');
        cy.get(TUI_TEXTFIELD_LOCATORS.HOST).compareSnapshot({
            name: 'input-number-write-value-42',
            cypressScreenshotOptions: {padding: 8},
        });
    });

    it('Patch value with empty value', () => {
        cy.get('#null').click();

        cy.get('@textfield').should('have.value', '');
        cy.get(TUI_TEXTFIELD_LOCATORS.HOST).compareSnapshot({
            name: 'input-number-write-value-empty-string',
            cypressScreenshotOptions: {padding: 8},
        });
    });

    it('Patch not empty value after textfield was already patched with empty string', () => {
        cy.get('#null').click();
        cy.get('#42').click();

        cy.get('@textfield').should('have.value', '42');
        cy.get(TUI_TEXTFIELD_LOCATORS.HOST).compareSnapshot({
            name: 'input-number-write-value-42-after-empty',
            cypressScreenshotOptions: {padding: 8},
        });
    });
});
