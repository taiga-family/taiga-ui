import {
    ChangeDetectionStrategy,
    Component,
    input,
    ViewEncapsulation,
} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {TuiDay} from '@taiga-ui/cdk';
import {TuiIcon, TuiInput, TuiRoot, TuiTextfield} from '@taiga-ui/core';
import {
    TuiChevron,
    TuiInputChip,
    TuiInputDate,
    TuiInputNumber,
    TuiInputPhoneInternational,
    tuiInputPhoneInternationalOptionsProvider,
    TuiInputRange,
    TuiPassword,
    TuiTextarea,
} from '@taiga-ui/kit';
import metadata from 'libphonenumber-js/mobile/metadata';
import {of} from 'rxjs';

@Component({
    selector: 'textfield-scale-fixture',
    imports: [
        FormsModule,
        TuiChevron,
        TuiIcon,
        TuiInput,
        TuiInputChip,
        TuiInputDate,
        TuiInputNumber,
        TuiInputPhoneInternational,
        TuiInputRange,
        TuiPassword,
        TuiRoot,
        TuiTextarea,
        TuiTextfield,
    ],
    templateUrl: './textfield-scale.html',
    styleUrl: './textfield-scale.less',
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [tuiInputPhoneInternationalOptionsProvider({metadata: of(metadata)})],
})
export class TextfieldScaleFixture {
    protected readonly date = new TuiDay(2026, 11, 13);
    protected readonly notes =
        'First line\nWrap this longer sentence around the trailing icon.\nThird line\nFourth line\nLast line';

    public readonly size = input.required<'m' | 's'>();
}

// Chrome skips the iOS guard. Expose only the textfield scaling rules, if present.
function enableIosScaling(win: Cypress.AUTWindow): void {
    for (const sheet of win.document.styleSheets) {
        if (sheet.href) {
            continue;
        }

        for (const rule of sheet.cssRules) {
            if (
                rule instanceof win.CSSSupportsRule &&
                rule.conditionText.includes('-webkit-touch-callout') &&
                rule.cssText.includes('tui-textfield') &&
                rule.cssText.includes('--t-scale')
            ) {
                for (const child of rule.cssRules) {
                    sheet.insertRule(child.cssText, sheet.cssRules.length);
                }
            }
        }
    }
}

describe('Textfield scaling', () => {
    beforeEach(() => cy.viewport(1000, 760));

    for (const size of ['s', 'm'] as const) {
        for (const dir of ['ltr', 'rtl']) {
            it(`renders ${size} fields in ${dir}`, () => {
                cy.document().then((doc) => doc.documentElement.setAttribute('dir', dir));
                cy.mount(TextfieldScaleFixture, {componentProperties: {size}});
                cy.window().then(enableIosScaling);
                cy.get(
                    `.t-scale-gallery tui-textfield:not([data-size="${size}"])`,
                ).should('not.exist');
                cy.get('[data-cy="tags"] input[tuiInputChip]').type('draft');
                cy.get('[data-cy="tags"] .t-filler').should('be.visible');
                cy.get('[data-cy="tags"]').compareSnapshot(
                    `textfield-tags-${size}-${dir}`,
                );
                cy.get('[data-cy="code"]').focus();
                cy.get('[data-cy="code"]').siblings('.t-filler').should('be.visible');
                cy.get('textarea').last().scrollTo('bottom');
                cy.get('.t-scale-gallery').compareSnapshot(
                    `textfield-scale-${size}-${dir}`,
                );
            });
        }
    }
});
