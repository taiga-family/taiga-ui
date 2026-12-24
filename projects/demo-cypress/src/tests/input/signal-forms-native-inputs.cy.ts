/*
// TODO: Uncomment the whole file when the `@angular/forms/signals` entry point becomes available,
// when Taiga UI drops support of Angular below 22 (stable API for signal forms appeared in Angular 22)
import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {form, FormField} from '@angular/forms/signals';
import {TuiInput, TuiRoot} from '@taiga-ui/core';

describe('tuiInput with native number and date fields in Signal Forms', () => {
    const initial = {age: 42, date: new Date('2026-12-03T00:00:00Z')};

    @Component({
        imports: [FormField, TuiInput, TuiRoot],
        template: `
            <tui-root>
                <tui-textfield>
                    <input
                        id="age"
                        tuiInput
                        type="number"
                        [formField]="fields.age"
                    />
                </tui-textfield>
                <tui-textfield>
                    <input
                        id="date"
                        tuiInput
                        type="date"
                        [formField]="fields.date"
                    />
                </tui-textfield>

                <output id="model-age">{{ fields.age().value() }}</output>
                <output id="model-date">{{ fields.date().value()?.toISOString() }}</output>

                <button
                    id="update"
                    type="button"
                    (click)="update()"
                >
                    Update model
                </button>
                <button
                    id="reset"
                    type="button"
                    (click)="reset()"
                >
                    Reset form
                </button>
            </tui-root>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Sandbox {
        protected readonly fields = form(signal(initial));

        protected update(): void {
            this.fields().value.set({age: 18, date: new Date('2027-01-02T00:00:00Z')});
        }

        protected reset(): void {
            this.fields().reset(initial);
        }
    }

    beforeEach(() => {
        cy.mount(Sandbox);
    });

    it('renders the initial numeric model value', () => {
        cy.get('#age').should('have.value', '42');
        cy.get('#model-age').should('have.text', '42');
    });

    it('renders the initial date without clearing it from the model', () => {
        cy.get('#date').should('have.value', '2026-12-03');
        cy.get('#model-date').should('have.text', '2026-12-03T00:00:00.000Z');
    });

    it('keeps the input values and the model in sync through edits, updates and reset', () => {
        cy.get('#update').click();
        cy.get('#age').should('have.value', '18');
        cy.get('#date').should('have.value', '2027-01-02');

        cy.get('#age').clear().type('21');
        cy.get('#date').type('2027-02-03');
        cy.get('#model-age').should('have.text', '21');
        cy.get('#model-date').should('have.text', '2027-02-03T00:00:00.000Z');

        cy.get('#reset').click();
        cy.get('#age').should('have.value', '42');
        cy.get('#date').should('have.value', '2026-12-03');
    });
});
*/
// eslint-disable-next-line unicorn/no-empty-file
