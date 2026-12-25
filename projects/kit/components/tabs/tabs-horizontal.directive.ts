import {type AfterViewChecked, Directive, effect, inject, input} from '@angular/core';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {
    WA_MUTATION_OBSERVER_INIT,
    WaMutationObserverService,
} from '@ng-web-apis/mutation-observer';
import {TUI_RTL_SELECTOR} from '@taiga-ui/cdk/constants';
import {tuiZonefree} from '@taiga-ui/cdk/observables';
import {tuiInjectElement} from '@taiga-ui/cdk/utils/dom';
import {tuiPx} from '@taiga-ui/cdk/utils/miscellaneous';

import {TuiTabsDirective} from './tabs.directive';
import {TUI_TABS_OPTIONS} from './tabs.options';

@Directive({
    selector: 'tui-tabs:not([vertical])',
    providers: [
        WaMutationObserverService,
        {
            provide: WA_MUTATION_OBSERVER_INIT,
            useValue: {
                childList: true,
                characterData: true,
                subtree: true,
            },
        },
    ],
    hostDirectives: [
        {
            directive: TuiTabsDirective,
            inputs: ['activeItemIndex', 'size'],
            outputs: ['activeItemIndexChange'],
        },
    ],
    host: {
        '[class._underline]': 'underline()',
        '[style.--t-color]':
            "underline() === true ? 'var(--tui-background-accent-1)' : underline()",
        '(animationend)': 'refresh()',
        '(keydown.arrowLeft.prevent)': 'onKeyDownArrow($event.target, -1)',
        '(keydown.arrowRight.prevent)': 'onKeyDownArrow($event.target, 1)',
    },
})
export class TuiTabsHorizontal implements AfterViewChecked {
    private readonly el = tuiInjectElement();
    private readonly options = inject(TUI_TABS_OPTIONS);
    private readonly tabs = inject(TuiTabsDirective);

    protected readonly sub = inject(WaMutationObserverService, {self: true})
        .pipe(tuiZonefree(), takeUntilDestroyed())
        .subscribe(() => this.refresh());

    public readonly underline = input(this.options.underline);

    constructor() {
        effect(() => {
            const index = this.tabs.activeItemIndex();
            const element = this.tabs.tabs[index];

            if (!element) {
                return;
            }

            const {offsetLeft, offsetWidth} = element;
            // `offsetLeft` is measured from the left edge of the host while the scroll
            // position is measured from the start edge, which is the right edge in RTL.
            // The tab can sit left of the host edge (negative `offsetLeft`) when the
            // content overflows, so the distance from the start edge is derived from
            // `clientWidth`, not `scrollWidth`.
            const direction = this.el.matches(TUI_RTL_SELECTOR) ? -1 : 1;
            const start =
                direction === -1
                    ? this.el.clientWidth - offsetLeft - offsetWidth
                    : offsetLeft;

            const scrollLeft = direction * this.el.scrollLeft;

            if (start < scrollLeft) {
                this.el.scrollLeft = direction * start;
            }

            if (start + offsetWidth > scrollLeft + this.el.clientWidth) {
                this.el.scrollLeft =
                    direction * (start + offsetWidth - this.el.clientWidth);
            }
        });
    }

    public ngAfterViewChecked(): void {
        this.refresh();
    }

    protected onKeyDownArrow(current: HTMLElement, step: number): void {
        const rtl = this.el.closest('[dir="ltr"], [dir="rtl"]')?.matches('[dir="rtl"]');

        this.tabs.moveFocus(current, rtl ? -step : step);
    }

    // TODO: Remove when anchor positioning will be available in all modern browsers: https://caniuse.com/css-anchor-positioning
    protected refresh(): void {
        if ('anchorName' in this.el.style) {
            return;
        }

        const {activeElement} = this.tabs;

        if (activeElement && !activeElement.isConnected) {
            return;
        }

        const {offsetLeft = 0, offsetWidth = 0} = activeElement || {};

        this.el.style.setProperty('--t-left', tuiPx(offsetLeft));
        this.el.style.setProperty('--t-width', tuiPx(offsetWidth));
    }
}
