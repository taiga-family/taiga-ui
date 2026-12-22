import {DOCUMENT} from '@angular/common';
import {computed, Directive, type ElementRef, inject} from '@angular/core';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {WA_IS_TOUCH} from '@ng-web-apis/platform';
import {EMPTY_CLIENT_RECT} from '@taiga-ui/cdk/constants';
import {TuiActiveZone} from '@taiga-ui/cdk/directives/active-zone';
import {tuiTypedFromEvent, tuiZoneOptimized} from '@taiga-ui/cdk/observables';
import {
    tuiGetActualTarget,
    tuiInjectElement,
    tuiPointToClientRect,
} from '@taiga-ui/cdk/utils/dom';
import {tuiAsDriver, tuiAsRectAccessor, TuiRectAccessor} from '@taiga-ui/core/classes';
import {TuiAnchorDelegate} from '@taiga-ui/core/utils/dom';
import {filter, merge} from 'rxjs';

import {TuiDropdownDriver} from './dropdown.driver';
import {TUI_DROPDOWN_ANCHOR} from './dropdown.providers';

@Directive({
    selector: '[tuiDropdownContext]',
    providers: [
        TuiActiveZone,
        TuiDropdownDriver,
        tuiAsDriver(TuiDropdownDriver),
        tuiAsRectAccessor(TuiDropdownContext),
        {provide: TUI_DROPDOWN_ANCHOR, useClass: TuiAnchorDelegate},
    ],
    host: {
        '[style.-webkit-touch-callout]': 'userSelect()',
        '[style.-webkit-user-select]': 'userSelect()',
        '[style.user-select]': 'userSelect()',
        '(longtap)': 'onContextMenu($event.detail.clientX, $event.detail.clientY)',
    },
})
export class TuiDropdownContext
    extends TuiRectAccessor
    implements ElementRef<HTMLElement>
{
    private readonly anchor = inject(TUI_DROPDOWN_ANCHOR);
    private readonly isTouch = inject(WA_IS_TOUCH);
    private currentRect = EMPTY_CLIENT_RECT;

    protected readonly userSelect = computed(() => (this.isTouch() ? 'none' : null));
    protected readonly activeZone = inject(TuiActiveZone);
    protected readonly driver = inject(TuiDropdownDriver);
    protected readonly doc = inject(DOCUMENT);
    protected readonly el = tuiInjectElement();
    protected readonly sub = merge(
        tuiTypedFromEvent(this.doc, 'pointerdown'),
        tuiTypedFromEvent(this.doc, 'keydown').pipe(filter(({key}) => key === 'Escape')),
        tuiTypedFromEvent(this.doc, 'contextmenu', {capture: true}),
    )
        .pipe(
            filter((event) => {
                const target = event ? tuiGetActualTarget(event) : null;

                return (
                    !target ||
                    (this.driver.value &&
                        (!this.activeZone.contains(target) || this.el.contains(target)))
                );
            }),
            tuiZoneOptimized(),
            takeUntilDestroyed(),
        )
        .subscribe(() => {
            this.driver.next(false);
            this.currentRect = EMPTY_CLIENT_RECT;
        });

    public readonly type = 'dropdown';

    /** @deprecated Inject {@link TUI_DROPDOWN_ANCHOR} instead. */
    public get nativeElement(): HTMLElement {
        return this.anchor.nativeElement;
    }

    public getClientRect(): DOMRect {
        return this.currentRect;
    }

    protected onContextMenu(x: number, y: number): void {
        const {top, left} = this.el.getBoundingClientRect();
        const {style} = this.anchor.nativeElement;

        this.currentRect = tuiPointToClientRect(x, y);
        style.top = `calc(anchor(top) + ${y - top}px)`;
        style.left = `calc(anchor(left, -100000px) + ${x - left}px)`;
        this.driver.next(true);
    }
}
