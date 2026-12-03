import {ChangeDetectionStrategy, Component} from '@angular/core';
import {TuiDropdown, TuiRoot} from '@taiga-ui/core';
import {TUI_DROPDOWN_LOCATORS} from '@taiga-ui/testing/locators';

describe('TuiDropdown', () => {
    @Component({
        imports: [TuiDropdown, TuiRoot],
        template: `
            <tui-root>
                <span
                    class="host"
                    [tuiDropdown]="dropdown"
                    [tuiDropdownManual]="true"
                ></span>

                <ng-template #dropdown>Dropdown</ng-template>
            </tui-root>
        `,
        styles: `
            .host {
                display: block;
                inline-size: 0;
                block-size: 0;
            }
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {}

    it('stays open for a zero-sized host', () => {
        cy.mount(Test);

        cy.get(TUI_DROPDOWN_LOCATORS.HOST).should('be.visible');
    });
});
