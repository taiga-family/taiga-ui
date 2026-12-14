import {
    ChangeDetectionStrategy,
    Component,
    input,
    ViewEncapsulation,
} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {TuiInputCardGroup} from '@taiga-ui/addon-commerce';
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
        TuiInputCardGroup,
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

describe('Textfield scaling', () => {
    beforeEach(() => cy.viewport(1000, 760));

    for (const size of ['s', 'm'] as const) {
        for (const dir of ['ltr', 'rtl']) {
            it(`renders ${size} fields in ${dir}`, () => {
                const value = 'draft';

                cy.document().then((doc) => doc.documentElement.setAttribute('dir', dir));
                cy.mount(TextfieldScaleFixture, {componentProperties: {size}});
                cy.get(
                    `.t-scale-gallery tui-textfield:not([data-size="${size}"])`,
                ).should('not.exist');
                cy.get('[data-cy="tags"] input[tuiInputChip]').type(value);
                cy.get('[data-cy="tags"] .t-filler').should(
                    'have.value',
                    dir === 'ltr' ? `${value}xxx` : `xxx${value}`,
                );
                cy.get('[data-cy="tags"]').compareSnapshot(
                    `textfield-tags-${size}-${dir}`,
                );
                cy.get('[data-cy="code"]').focus();
                cy.get('[data-cy="code"]')
                    .siblings('.t-filler')
                    .should('have.value', dir === 'ltr' ? '12340000' : '00001234');
                cy.get('textarea').last().scrollTo('bottom');

                const snapshot = `textfield-scale-${size}-${dir}`;

                cy.get('.t-scale-gallery').compareSnapshot(snapshot);
                cy.get('.t-scale-gallery').invoke('append', '<style></style>');

                // Compare each reset with the same unmodified gallery.
                for (const sizing of ['border-box', 'content-box', 'inherit']) {
                    cy.get('.t-scale-gallery > style').invoke(
                        'text',
                        `html { box-sizing: border-box; }
                        *, *::before, *::after { box-sizing: ${sizing}; }`,
                    );
                    cy.get('.t-scale-gallery').compareSnapshot(snapshot);
                }
            });
        }
    }
});
