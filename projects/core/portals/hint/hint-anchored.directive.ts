import {type AfterViewInit, DestroyRef, Directive, inject} from '@angular/core';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {WA_CSS} from '@ng-web-apis/common';
import {EMPTY_CLIENT_RECT} from '@taiga-ui/cdk/constants';
import {TuiHoveredService} from '@taiga-ui/cdk/directives/hovered';
import {tuiInjectElement, tuiIsHTMLElement} from '@taiga-ui/cdk/utils/dom';
import {tuiClamp} from '@taiga-ui/cdk/utils/math';
import {tuiPx} from '@taiga-ui/cdk/utils/miscellaneous';
import {
    TuiPositionAccessor,
    tuiProvideAccessor,
    TuiRectAccessor,
} from '@taiga-ui/core/classes';
import {
    TuiCSSZoomService,
    TuiPositionService,
    TuiVisualViewportService,
} from '@taiga-ui/core/services';
import {TUI_ANCHOR_SUPPORT, TUI_VIEWPORT} from '@taiga-ui/core/tokens';
import {map, takeWhile} from 'rxjs';

import {TuiHintDirective} from './hint.directive';
import {TUI_HINT_OFFSET} from './hint.providers';
import {TuiHintHover} from './hint-hover.directive';
import {TuiHintPosition} from './hint-position.directive';

const GAP = 8;

@Directive({
    providers: [
        TuiPositionService,
        TuiHoveredService,
        TuiCSSZoomService,
        tuiProvideAccessor(TuiPositionAccessor, 'hint'),
        tuiProvideAccessor(TuiRectAccessor, 'hint'),
    ],
    host: {
        '[class._anchored]': 'anchored',
        '[style.--t-arrow.px]': 'offset.arrow * 2',
        '[style.--t-centered]': 'position.centered() ? "anchor(center)" : "initial"',
        '[style.--t-offset.px]': 'offset.bubble',
    },
})
export class TuiHintAnchored implements AfterViewInit {
    private readonly el = tuiInjectElement();
    private readonly hover = inject(TuiHintHover);
    private readonly vvs = inject(TuiVisualViewportService);
    private readonly zoom = inject(TuiCSSZoomService);
    private readonly viewport = inject(TUI_VIEWPORT);
    private readonly rect = inject(TuiRectAccessor);
    private readonly accessor = inject(TuiPositionAccessor);
    private readonly directive = inject(TuiHintDirective);
    private readonly styles$ = inject(TuiPositionService).pipe(
        takeWhile(
            () =>
                this.directive.el.isConnected &&
                this.directive.el.getClientRects().length > 0,
        ),
        map((point) => this.zoom.descale(this.vvs.correct(point))),
        takeUntilDestroyed(),
    );

    protected readonly position = inject(TuiHintPosition);
    protected readonly offset = inject(TUI_HINT_OFFSET);
    protected readonly anchored =
        inject(TUI_ANCHOR_SUPPORT) &&
        // TODO: Remove when fixed: https://bugzilla.mozilla.org/show_bug.cgi?id=2092016
        !inject(WA_CSS).supports('-moz-appearance', 'none') &&
        'position' in this.accessor &&
        this.viewport.type === 'window' &&
        (this.directive.el.matches('svg') || tuiIsHTMLElement(this.directive.el));

    protected readonly sub = inject(TuiHoveredService)
        .pipe(takeUntilDestroyed())
        .subscribe((hover) => this.hover.toggle(hover));

    constructor() {
        this.hover.tooltip = this.el;
        inject(DestroyRef).onDestroy(() => {
            if (this.hover.tooltip === this.el) {
                this.hover.tooltip = null;
            }
        });
    }

    public ngAfterViewInit(): void {
        if (this.anchored) {
            this.accessor.position?.(this.el);
        } else {
            this.styles$.subscribe({
                next: (point) => this.update(...point),
                complete: () => this.directive.toggle(false),
            });
        }
    }

    private update(left: number, top: number): void {
        const {clientHeight, clientWidth} = this.el;
        const clientRect = this.rect.getClientRect();

        if (clientRect === EMPTY_CLIENT_RECT || !clientHeight || !clientWidth) {
            return;
        }

        const rect = this.zoom.descale(clientRect);
        const viewport = this.zoom.descale(this.viewport.getClientRect());
        const max = Math.max(GAP, viewport.width + viewport.left - clientWidth - GAP);
        const safeLeft = tuiClamp(Math.max(GAP, left), viewport.left + GAP, max);
        const startX = Math.round(safeLeft) === Math.round(rect.left);
        const startY = Math.round(top) === Math.round(rect.top);
        const endX = Math.round(safeLeft + clientWidth) === Math.round(rect.right);
        const endY = Math.round(top + clientHeight) === Math.round(rect.bottom);
        const [centerX, centerY] = this.zoom.descale(
            this.vvs.correct([
                clientRect.left + clientRect.width / 2,
                clientRect.top + clientRect.height / 2,
            ]),
        );

        const beakLeft = centerX - safeLeft;
        const beakTop = centerY - top;
        const {arrow} = this.offset;

        /* eslint-disable no-nested-ternary */
        const x = startX ? arrow : endX ? clientWidth - arrow : beakLeft;
        const y = startY ? arrow : endY ? clientHeight - arrow : beakTop;

        this.apply(
            tuiPx(Math.round(top)),
            tuiPx(Math.round(safeLeft)),
            Math.round((tuiClamp(y, 0, clientHeight) / clientHeight) * 100),
            Math.round((tuiClamp(x, 0, clientWidth) / clientWidth) * 100),
        );
    }

    private apply(top: string, left: string, beakTop: number, beakLeft: number): void {
        this.el.style.setProperty('top', top);
        this.el.style.setProperty('left', left);
        this.el.style.setProperty('--t-top', `${beakTop}%`);
        this.el.style.setProperty('--t-left', `${beakLeft}%`);
        this.el.style.setProperty(
            '--t-rotate',
            !beakLeft || Math.ceil(beakLeft) === 100 ? '90deg' : '0deg',
        );
    }
}
