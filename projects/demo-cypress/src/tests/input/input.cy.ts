import {ChangeDetectionStrategy, Component, input, model} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {TuiInput, TuiRoot} from '@taiga-ui/core';
import {TUI_INPUT_LOCATORS, TUI_TEXTFIELD_LOCATORS} from '@taiga-ui/testing/locators';

@Component({
    imports: [FormsModule, TuiInput, TuiRoot],
    template: `
        <tui-root>
            <tui-textfield
                #textfield
                [content]="textfield.focused() ? '' : content()"
                [filler]="filler()"
            >
                <input
                    tuiInput
                    [placeholder]="placeholder()"
                    [(ngModel)]="initialValue"
                />
            </tui-textfield>
        </tui-root>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestTextfield {
    public readonly initialValue = model('');
    public readonly filler = input('');
    public readonly content = input('');
    public readonly placeholder = input('');
}

describe('Input', () => {
    beforeEach(() => cy.viewport(200, 150));

    describe('without any form binding', () => {
        @Component({
            imports: [TuiInput, TuiRoot],
            template: `
                <tui-root>
                    <tui-textfield>
                        <label tuiLabel>Name</label>
                        <input tuiInput />
                    </tui-textfield>
                </tui-root>
            `,
            changeDetection: ChangeDetectionStrategy.OnPush,
        })
        class TextfieldWithoutFormsSandbox {}

        it('renders and stays editable', () => {
            cy.mount(TextfieldWithoutFormsSandbox);

            cy.get(TUI_TEXTFIELD_LOCATORS.HOST)
                .find(TUI_INPUT_LOCATORS.INPUT)
                .type('abc')
                .should('have.value', 'abc');
            cy.get(TUI_TEXTFIELD_LOCATORS.HOST).should('not.have.attr', 'data-mode');
        });
    });

    describe('[filler] property', () => {
        describe('with initial value', () => {
            ['2', '23', '23:', '23:5', '23:59'].forEach((initialValue) => {
                it(initialValue, () => {
                    cy.mount(TestTextfield, {
                        componentProperties: {
                            initialValue,
                            filler: 'HH:MM',
                        },
                    });

                    cy.get(TUI_TEXTFIELD_LOCATORS.HOST)
                        .find(TUI_INPUT_LOCATORS.INPUT)
                        .focus();
                    cy.get(TUI_TEXTFIELD_LOCATORS.HOST).compareSnapshot(
                        `[filler]-initial-value_${initialValue.replaceAll(':', '-')}`,
                    );
                });
            });
        });

        describe('user types new value', () => {
            beforeEach(() => {
                cy.mount(TestTextfield, {componentProperties: {filler: 'HH:MM'}});

                cy.get(TUI_TEXTFIELD_LOCATORS.HOST)
                    .find(TUI_INPUT_LOCATORS.INPUT)
                    .focus();
            });

            ['2', '23', '23:', '23:5', '23:59'].forEach((value) => {
                it(value, () => {
                    cy.get(TUI_TEXTFIELD_LOCATORS.HOST)
                        .find(TUI_INPUT_LOCATORS.INPUT)
                        .type(value);

                    cy.get(TUI_TEXTFIELD_LOCATORS.HOST).compareSnapshot(
                        `[filler]-user-types_${value.replaceAll(':', '-')}`,
                    );
                });
            });
        });
    });

    describe('[content] property', () => {
        beforeEach(() => {
            cy.mount(TestTextfield, {
                componentProperties: {
                    initialValue: '42',
                    content: 'TOP-SECRET',
                },
            });
        });

        it('shows content for untouched field without focus', () => {
            cy.get(TUI_TEXTFIELD_LOCATORS.HOST).compareSnapshot(
                '[content]-pristine-unfocused',
            );
        });

        it('hides content and show value on focus', () => {
            cy.get(TUI_TEXTFIELD_LOCATORS.HOST).find(TUI_INPUT_LOCATORS.INPUT).focus();

            cy.get(TUI_TEXTFIELD_LOCATORS.HOST).compareSnapshot('[content]-focused');
        });

        it('shows content again after blur', () => {
            cy.get(TUI_TEXTFIELD_LOCATORS.HOST)
                .find(TUI_INPUT_LOCATORS.INPUT)
                .focus()
                .wait(300) // to ensure that all possible operations are finished
                .blur();

            cy.get(TUI_TEXTFIELD_LOCATORS.HOST).compareSnapshot('[content]-after-blur');
        });
    });

    describe('[placeholder]', () => {
        beforeEach(() => {
            cy.mount(TestTextfield, {
                componentProperties: {
                    initialValue: '',
                    placeholder:
                        'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
                },
            });
        });

        it('long placeholder', () => {
            cy.get(TUI_TEXTFIELD_LOCATORS.HOST)
                .find(TUI_INPUT_LOCATORS.INPUT)
                .focus()
                .wait(300) // to ensure that all possible operations are finished
                .blur();

            cy.get(TUI_TEXTFIELD_LOCATORS.HOST).compareSnapshot(
                '[placeholder]-long-placeholder',
            );
        });
    });
});
