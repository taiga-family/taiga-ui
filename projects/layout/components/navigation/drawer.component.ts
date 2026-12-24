import {
    ChangeDetectionStrategy,
    Component,
    computed,
    DestroyRef,
    effect,
    inject,
    signal,
    TemplateRef,
    viewChild,
} from '@angular/core';
import {TuiActiveZone} from '@taiga-ui/cdk/directives/active-zone';
import {TuiAnimated} from '@taiga-ui/cdk/directives/animated';
import {tuiIsHTMLElement} from '@taiga-ui/cdk/utils/dom';
import {tuiButtonOptionsProvider} from '@taiga-ui/core/components/button';
import {TuiScrollbar} from '@taiga-ui/core/components/scrollbar';
import {tuiIconStart} from '@taiga-ui/core/directives/icons';
import {
    TUI_DROPDOWN_COMPONENT,
    tuiDropdown,
    TuiDropdownDirective,
    TuiDropdownOpen,
    TuiWithDropdownOpen,
} from '@taiga-ui/core/portals/dropdown';
import {TUI_COMMON_ICONS, TUI_ICON_END} from '@taiga-ui/core/tokens';
import {TUI_LAYOUT_ICONS} from '@taiga-ui/layout/tokens';
import {PolymorpheusOutlet} from '@taiga-ui/polymorpheus';

@Component({
    imports: [PolymorpheusOutlet, TuiScrollbar],
    template: `
        <tui-scrollbar [style.height.%]="100">
            <ng-container *polymorpheusOutlet="directive.content()" />
        </tui-scrollbar>
    `,
    styleUrl: './drawer.style.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
    hostDirectives: [TuiActiveZone, TuiAnimated],
    host: {
        tuiTheme: 'dark',
        '[style.inset-block-start.px]': 'top()',
    },
})
class TuiDrawerComponent {
    protected readonly directive = inject(TuiDropdownDirective);
    protected readonly top = signal(this.getTop());

    constructor() {
        const header = this.directive.el.offsetParent;

        if (!tuiIsHTMLElement(header)) {
            return;
        }

        // the safe area changes only the border box of the header
        const observer = new ResizeObserver(() => this.top.set(this.getTop()));

        observer.observe(header, {box: 'border-box'});
        inject(DestroyRef).onDestroy(() => observer.disconnect());
    }

    private getTop(): number {
        const header = this.directive.el.offsetParent;

        return tuiIsHTMLElement(header) && tuiIsHTMLElement(header.offsetParent)
            ? header.getBoundingClientRect().bottom -
                  Math.max(header.offsetParent.getBoundingClientRect().top, 0)
            : 0;
    }
}

@Component({
    // TODO: move to host directives
    selector: '[tuiIconButton][tuiNavigationDrawer]',
    template: '<ng-template><ng-content /></ng-template>',
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [
        tuiButtonOptionsProvider({appearance: 'secondary-grayscale'}),
        {
            provide: TUI_ICON_END,
            useFactory: () => inject(TUI_LAYOUT_ICONS).grid,
        },
        {
            provide: TUI_DROPDOWN_COMPONENT,
            useValue: TuiDrawerComponent,
        },
    ],
    hostDirectives: [TuiDropdownDirective, TuiWithDropdownOpen],
})
export class TuiDrawerDirective {
    private readonly x = inject(TUI_COMMON_ICONS).close;
    private readonly dropdown = tuiDropdown(null);
    private readonly open = inject(TuiDropdownOpen).open;

    protected readonly template = viewChild(TemplateRef);
    protected readonly ef = effect(() => this.dropdown.set(this.template()));
    protected readonly icon = tuiIconStart(computed(() => (this.open() ? this.x : '')));
}
