import {ChangeDetectionStrategy, Component, Input} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {TUI_ANIMATIONS_SPEED, TuiLoader, TuiRoot, TuiTextfield} from '@taiga-ui/core';
import {TuiChevron} from '@taiga-ui/kit';

@Component({
    standalone: true,
    imports: [FormsModule, TuiChevron, TuiLoader, TuiRoot, TuiTextfield],
    template: `
        <tui-root>
            <tui-textfield tuiChevron>
                <input
                    tuiTextfield
                    [disabled]="disabled"
                    [(ngModel)]="value"
                />
                <tui-loader [showLoader]="loading">
                    <input type="checkbox" />
                </tui-loader>
            </tui-textfield>
        </tui-root>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [{provide: TUI_ANIMATIONS_SPEED, useValue: 0}],
})
export class TestTextfieldWithLoader {
    protected value = 'Value';

    @Input()
    public loading = false;

    @Input()
    public disabled = false;
}

function chevronOpacity($el: JQuery): string {
    return getComputedStyle($el[0]!, '::after').opacity;
}

describe('Textfield with Loader inside', () => {
    beforeEach(() => cy.viewport(300, 150));

    it('does not dim the chevron while the loader is shown', () => {
        cy.mount(TestTextfieldWithLoader, {componentProperties: {loading: true}});

        cy.get('tui-loader fieldset').should('be.disabled');
        cy.get('tui-loader input[type="checkbox"]').should('be.disabled');
        cy.get('tui-textfield').should(($el) =>
            expect(chevronOpacity($el)).to.equal('1'),
        );
    });

    it('keeps the chevron opacity when the loader is toggled', () => {
        cy.mount(TestTextfieldWithLoader, {componentProperties: {loading: false}}).then(
            ({fixture}) => {
                fixture.componentRef.setInput('loading', true);
                fixture.detectChanges();
            },
        );

        cy.get('tui-loader fieldset').should('be.disabled');
        cy.get('tui-textfield').should(($el) =>
            expect(chevronOpacity($el)).to.equal('1'),
        );
    });

    it('still dims the chevron when the input is disabled', () => {
        cy.mount(TestTextfieldWithLoader, {
            componentProperties: {loading: true, disabled: true},
        });

        cy.get('input[tuiTextfield]').should('be.disabled');
        cy.get('tui-textfield').should(($el) =>
            expect(chevronOpacity($el)).not.to.equal('1'),
        );
    });
});
