import {ChangeDetectionStrategy, Component, output} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {TuiFilterByInputPipe, TuiRoot} from '@taiga-ui/core';
import {TuiChevron, TuiComboBox, TuiDataListWrapper} from '@taiga-ui/kit';
import {
    TUI_DATA_LIST_LOCATORS,
    TUI_DROPDOWN_LOCATORS,
    TUI_TEXTFIELD_LOCATORS,
} from '@taiga-ui/testing/locators';
import {createOutputSpy} from 'cypress/angular';

const ITEMS = [
    ['Caesar', 'Greek', 'Apple and Chicken', 'Chicken'],
    ['Broccoli Cheddar', 'Chicken and Rice', 'Chicken Noodle'],
] as const;

@Component({
    imports: [
        ReactiveFormsModule,
        TuiChevron,
        TuiComboBox,
        TuiDataListWrapper,
        TuiFilterByInputPipe,
        TuiRoot,
    ],
    template: `
        <tui-root>
            <tui-textfield tuiChevron>
                <input
                    placeholder="Enter"
                    tuiComboBox
                    [formControl]="control"
                />

                <tui-data-list-wrapper
                    *tuiDropdown
                    [items]="items | tuiFilterByInput"
                    [labels]="labels"
                />
            </tui-textfield>
        </tui-root>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Sandbox {
    protected readonly control = new FormControl<string | null>(null);
    protected labels = ['Salad', 'Soup'] as const;
    protected readonly items = ITEMS;

    public readonly valueChanges = output<string | null>();

    constructor() {
        this.control.valueChanges.subscribe((x) => this.valueChanges.emit(x));
    }
}

describe('ComboBox + DataListWrapper with groups (2d array items)', () => {
    beforeEach(() => {
        cy.mount(Sandbox, {
            componentProperties: {valueChanges: createOutputSpy('valueChanges')},
        });
    });

    it('all items are visible if dropdown open for empty textfield', () => {
        cy.get(TUI_TEXTFIELD_LOCATORS.INPUT).click().should('have.value', '');
        cy.get(TUI_DROPDOWN_LOCATORS.HOST).should('be.visible');
        cy.get(TUI_DATA_LIST_LOCATORS.OPTION).should('have.length', ITEMS.flat().length);

        ITEMS.flat().forEach((item) => {
            cy.get(TUI_DATA_LIST_LOCATORS.HOST).contains(item);
        });
    });

    it('filter works for both groups', () => {
        cy.get(TUI_TEXTFIELD_LOCATORS.INPUT).type('cHiCkE');
        cy.get(TUI_DROPDOWN_LOCATORS.HOST).should('be.visible');
        cy.get(TUI_DATA_LIST_LOCATORS.OPTION).should('have.length', 4);

        cy.get(TUI_DATA_LIST_LOCATORS.HOST).should('contain', 'Apple and Chicken');
        cy.get(TUI_DATA_LIST_LOCATORS.HOST).should('contain', 'Chicken');
        cy.get(TUI_DATA_LIST_LOCATORS.HOST).should('contain', 'Chicken and Rice');
        cy.get(TUI_DATA_LIST_LOCATORS.HOST).should('contain', 'Chicken Noodle');

        // Filtered
        cy.get(TUI_DATA_LIST_LOCATORS.HOST).should('not.contain', 'Caesar');
        cy.get(TUI_DATA_LIST_LOCATORS.HOST).should('not.contain', 'Greek');
        cy.get(TUI_DATA_LIST_LOCATORS.HOST).should('not.contain', 'Broccoli Cheddar');
    });

    it('reset filter for both groups on exact match', () => {
        cy.get(TUI_TEXTFIELD_LOCATORS.INPUT).type('cHiCkE');
        cy.get(TUI_DATA_LIST_LOCATORS.OPTION).should('have.length', 4);

        cy.get(TUI_TEXTFIELD_LOCATORS.INPUT).type('n').should('have.value', 'Chicken');
        cy.get(TUI_DATA_LIST_LOCATORS.OPTION).should('have.length', ITEMS.flat().length);

        cy.get('@valueChanges').should('have.been.calledOnceWith', 'Chicken');

        ITEMS.flat().forEach((item) => {
            cy.get(TUI_DATA_LIST_LOCATORS.HOST).contains(item);
        });
    });
});
