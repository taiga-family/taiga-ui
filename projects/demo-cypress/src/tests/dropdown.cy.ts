import {
    ChangeDetectionStrategy,
    Component,
    inject,
    type OnInit,
    signal,
    type TemplateRef,
    viewChild,
    ViewContainerRef,
} from '@angular/core';
import {TuiAnimated} from '@taiga-ui/cdk';
import {
    TUI_ANCHOR_SUPPORT,
    TUI_DROPDOWN_COMPONENT,
    TuiDropdown,
    TuiRoot,
} from '@taiga-ui/core';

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

        cy.get('tui-dropdown').should('be.visible');
    });
});

@Component({
    imports: [TuiDropdown, TuiRoot],
    template: `
        <tui-root>
            <button
                type="button"
                (click)="visible.set(false)"
            >
                Remove host
            </button>
            @if (visible()) {
                <button
                    type="button"
                    [tuiDropdown]="dropdown"
                    [tuiDropdownManual]="open()"
                    (click)="open.set(!open())"
                >
                    Toggle dropdown
                </button>
            }
            <ng-template #dropdown>
                <button
                    tuiDropdown="Nested content"
                    tuiDropdownAuto
                    type="button"
                >
                    Toggle nested dropdown
                </button>
            </ng-template>
        </tui-root>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
class DestroyedHost {
    protected readonly visible = signal(true);
    protected readonly open = signal(false);
}

@Component({
    imports: [TuiDropdown, TuiRoot],
    template: `
        <tui-root>
            <ng-container #container />
            <ng-template #trigger>
                <button
                    #dropdown="tuiDropdown"
                    tuiDropdown="Content"
                    type="button"
                    (click)="dropdown.toggle(true)"
                >
                    Open
                </button>
            </ng-template>
        </tui-root>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
class DestroyedDuringInit {
    private readonly container = viewChild.required('container', {
        read: ViewContainerRef,
    });

    private readonly trigger = viewChild.required<TemplateRef<unknown>>('trigger');

    public createHost(): void {
        this.container().createEmbeddedView(this.trigger());
    }

    public destroyHost(): void {
        this.container().clear();
    }
}

@Component({
    selector: 'tui-test-popup',
    template: 'Content',
    changeDetection: ChangeDetectionStrategy.OnPush,
    hostDirectives: [TuiAnimated],
})
class CustomDropdown implements OnInit {
    private readonly host = inject(DestroyedDuringInit);

    public ngOnInit(): void {
        this.host.destroyHost();
    }
}

describe('Dropdown host destruction', () => {
    const dropdown = 'tui-dropdown';
    const closing = 'tui-dropdown.tui-leave';

    function toggle(): void {
        cy.contains('button', 'Toggle dropdown').click();
    }

    function removeHost(): void {
        cy.contains('button', 'Remove host').click();
        cy.get(dropdown).should('not.exist');
    }

    function enableLeaveAnimation(): void {
        cy.document().then((doc) => {
            const style = doc.createElement('style');

            style.id = 'dropdown-leave-animation';
            style.textContent =
                'tui-dropdown.tui-leave { animation-duration: 60s !important; }';
            doc.head.append(style);
        });
    }

    afterEach(() => {
        cy.document().then((doc) =>
            doc.querySelector('#dropdown-leave-animation')?.remove(),
        );
    });

    for (const anchorPositioning of [true, false]) {
        describe(`anchor positioning: ${anchorPositioning}`, () => {
            beforeEach(() => {
                cy.mount(DestroyedHost, {
                    providers: [
                        {provide: TUI_ANCHOR_SUPPORT, useValue: anchorPositioning},
                    ],
                });
                enableLeaveAnimation();
            });

            it('removes an open dropdown with its host', () => {
                toggle();
                cy.get(dropdown).should('be.visible');

                removeHost();
            });

            it('removes a closing dropdown with its host', () => {
                toggle();
                cy.get(dropdown).should('be.visible');

                toggle();
                cy.get(closing).should('exist');

                removeHost();
            });

            it('removes all closing and reopened dropdowns with their host', () => {
                for (const count of [1, 2]) {
                    toggle();
                    cy.get(dropdown).should('have.length', count);

                    toggle();
                    cy.get(closing).should('have.length', count);
                }

                toggle();
                cy.get(dropdown).should('have.length', 3);

                removeHost();
            });

            it('removes a nested dropdown with its host', () => {
                toggle();
                cy.contains('button', 'Toggle nested dropdown').click();
                cy.get(dropdown).should('have.length', 2);

                removeHost();
            });
        });
    }

    for (const action of ['finish', 'cancel'] as const) {
        it(`removes a closed dropdown on animation ${action}`, () => {
            cy.mount(DestroyedHost);
            enableLeaveAnimation();

            toggle();
            cy.get(dropdown).should('be.visible');

            toggle();
            cy.get(closing).then(([el]) => {
                el?.getAnimations().forEach((animation) => animation[action]());
            });
            cy.get(dropdown).should('not.exist');

            toggle();
            cy.get(dropdown).should('be.visible');

            removeHost();
        });
    }

    it('removes a dropdown without animations', () => {
        cy.mount(DestroyedHost);

        toggle();
        cy.get(dropdown).should('be.visible');

        toggle();
        cy.get(dropdown).should('not.exist');

        toggle();
        cy.get(dropdown).should('be.visible');

        removeHost();
    });

    it('removes a dropdown when its host is destroyed during initialization', () => {
        cy.mount(DestroyedDuringInit, {
            providers: [{provide: TUI_DROPDOWN_COMPONENT, useValue: CustomDropdown}],
        }).then(({component, fixture}) => {
            component.createHost();
            fixture.detectChanges();
        });

        cy.contains('button', 'Open').click();
        cy.contains('button', 'Open').should('not.exist');
        cy.get('tui-test-popup').should('not.exist');
    });
});
