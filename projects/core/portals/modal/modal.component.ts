import {DOCUMENT} from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    inject,
    type OnDestroy,
    type OnInit,
    signal,
    ViewEncapsulation,
} from '@angular/core';
import {TUI_VERSION} from '@taiga-ui/cdk/constants';
import {TuiActiveZone} from '@taiga-ui/cdk/directives/active-zone';
import {TuiFocusTrap} from '@taiga-ui/cdk/directives/focus-trap';
import {type TuiPortalContext} from '@taiga-ui/cdk/portals';
import {tuiGetFocused} from '@taiga-ui/cdk/utils/focus';
import {TuiScrollControls, TuiScrollRef} from '@taiga-ui/core/components/scrollbar';
import {
    injectContext,
    type PolymorpheusContent,
    PolymorpheusOutlet,
} from '@taiga-ui/polymorpheus';

@Component({
    selector: 'tui-modal',
    imports: [PolymorpheusOutlet, TuiScrollControls, TuiScrollRef],
    template: `
        <div tuiScrollRef>
            <ng-container *polymorpheusOutlet="component(); context: context" />
            <tui-scroll-controls class="t-scrollbars" />
        </div>
    `,
    styles: `
        [data-tui-version='${TUI_VERSION}'] {
            @import './modal.style.less';
        }
    `,
    encapsulation: ViewEncapsulation.None,
    // eslint-disable-next-line @angular-eslint/prefer-on-push-component-change-detection
    changeDetection: ChangeDetectionStrategy.Default,
    hostDirectives: [TuiActiveZone, TuiFocusTrap],
    host: {
        'aria-modal': 'true',
        'data-tui-version': TUI_VERSION,
        role: 'dialog',
        class: 'tui-enter',
        '[attr.aria-labelledby]': 'context.id',
        '(animationend.self)': '$event.target.classList.remove("tui-enter")',
    },
})
export class TuiModalComponent<T> implements OnDestroy, OnInit {
    private readonly portalContext = injectContext<TuiPortalContext<T>>();
    private readonly current = inject(TuiActiveZone);
    private readonly parent = findActive(
        inject(TuiActiveZone, {skipSelf: true}),
        tuiGetFocused(inject(DOCUMENT)),
    );

    public readonly context: TuiPortalContext<T> = {
        ...this.portalContext,
        $implicit: {
            next: (value) => this.portalContext.$implicit.next(value),
            error: (error: unknown) =>
                this.close(() => this.portalContext.$implicit.error(error)),
            complete: () => this.close(() => this.portalContext.$implicit.complete()),
        },
        completeWith: (value) => this.close(() => this.portalContext.completeWith(value)),
    };

    public readonly component = signal<PolymorpheusContent<TuiPortalContext<T>>>(null);
    public close: (notify: () => void) => void = (notify) => notify();

    public ngOnInit(): void {
        this.current.tuiActiveZoneParentSetter = this.parent;
    }

    public ngOnDestroy(): void {
        this.current.tuiActiveZoneParentSetter = null;
    }
}

function findActive(zone: TuiActiveZone, el: Element | null): TuiActiveZone | null {
    if (!el || !zone.contains(el)) {
        return null;
    }

    const active = zone.children.find(
        (child) => !child['el'].matches('[tuiActiveZoneAdapter]') && child.contains(el),
    );

    return active ? findActive(active, el) : zone;
}
