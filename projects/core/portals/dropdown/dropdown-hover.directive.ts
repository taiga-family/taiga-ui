import {DOCUMENT} from '@angular/common';
import {
    contentChild,
    Directive,
    ElementRef,
    inject,
    input,
    type Signal,
    signal,
    type WritableSignal,
} from '@angular/core';
import {toObservable} from '@angular/core/rxjs-interop';
import {TuiActiveZone} from '@taiga-ui/cdk/directives/active-zone';
import {tuiTypedFromEvent, tuiZoneOptimized} from '@taiga-ui/cdk/observables';
import {
    tuiGetActualTarget,
    tuiInjectElement,
    tuiIsElement,
} from '@taiga-ui/cdk/utils/dom';
import {tuiAsDriver, TuiDriver} from '@taiga-ui/core/classes';
import {
    delay,
    distinctUntilChanged,
    EMPTY,
    filter,
    fromEvent,
    map,
    merge,
    of,
    share,
    startWith,
    switchMap,
    takeUntil,
    tap,
} from 'rxjs';

import {TuiDropdownDirective} from './dropdown.directive';
import {TUI_DROPDOWN_HOVER_OPTIONS} from './dropdown-hover.options';
import {TuiDropdownOpen} from './dropdown-open.directive';

@Directive({
    selector: '[tuiDropdownHover]',
    providers: [TuiActiveZone, tuiAsDriver(TuiDropdownHover)],
    host: {'(click.capture)': 'onClick($event)'},
})
export class TuiDropdownHover extends TuiDriver {
    private readonly dropdownHost = contentChild('tuiDropdownHost', {
        descendants: true,
        read: ElementRef,
    });

    private readonly directive = inject(TuiDropdownDirective);
    private readonly el = tuiInjectElement();
    private readonly doc = inject(DOCUMENT);
    private readonly options = inject(TUI_DROPDOWN_HOVER_OPTIONS);
    private readonly open = inject(TuiDropdownOpen, {optional: true});

    private readonly stream$ = merge(
        /**
         * Dropdown can be removed not only via click/touch –
         * swipe on mobile devices removes dropdown sheet without triggering new mouseover / mouseout events.
         */
        toObservable(this.directive.ref).pipe(
            filter((x) => !x && this.hovered()),
            switchMap(() =>
                tuiTypedFromEvent(this.doc, 'pointerdown').pipe(
                    map(tuiGetActualTarget),
                    delay(this.tuiDropdownHideDelay()),
                    startWith(null),
                    takeUntil(fromEvent(this.doc, 'mouseover')),
                ),
            ),
            map((element) => tuiIsElement(element) && this.isHovered(element)),
        ),
        tuiTypedFromEvent(this.doc, 'focusout').pipe(
            filter(
                ({target, relatedTarget}) =>
                    tuiIsElement(target) &&
                    this.isHovered(target) &&
                    (!tuiIsElement(relatedTarget) || !this.isHovered(relatedTarget)) &&
                    !this.detached,
            ),
            map(() => 'focusout' as const),
        ),
        tuiTypedFromEvent(this.doc, 'focusin').pipe(
            filter(
                ({target}) =>
                    this.hovered() &&
                    !!this.directive.ref() &&
                    tuiIsElement(target) &&
                    this.isHovered(target),
            ),
            map(() => 'focusin' as const),
        ),
        merge(
            tuiTypedFromEvent(this.doc, 'mouseover').pipe(map(tuiGetActualTarget)),
            tuiTypedFromEvent(this.doc, 'mouseout').pipe(map((e) => e.relatedTarget)),
        ).pipe(
            map((element) => tuiIsElement(element) && this.isHovered(element)),
            filter((hovered) => hovered || !this.detached),
        ),
    ).pipe(
        distinctUntilChanged(),
        switchMap((v) => {
            const show = v === true || v === 'focusin';
            const state$ = of(show);
            const delayed$ = state$.pipe(
                delay(show ? this.tuiDropdownShowDelay() : this.tuiDropdownHideDelay()),
                takeUntil(this.open ? fromEvent(this.el, 'pointerdown') : EMPTY),
            );

            return typeof v === 'boolean' ? delayed$ : state$;
        }),
        tuiZoneOptimized(),
        tap((hovered) => {
            (this.hovered as WritableSignal<boolean>).set(hovered);
            this.open?.toggle(hovered);
        }),
        share(),
    );

    public readonly hovered: Signal<boolean> = signal(false);
    public readonly tuiDropdownShowDelay = input(this.options.showDelay);
    public readonly tuiDropdownHideDelay = input(this.options.hideDelay);
    public readonly type = 'dropdown';

    constructor() {
        super((subscriber) => this.stream$.subscribe(subscriber));
    }

    protected onClick(event: MouseEvent): void {
        if (this.hovered() && this.open) {
            event.preventDefault();
        }
    }

    // A dropdown with neither its own zone nor its own elements (e.g. a sheet) lives elsewhere and closes by its own means
    private get detached(): boolean {
        const ref = this.directive.ref();

        return (
            !!ref &&
            !ref.injector.get(TuiActiveZone, null, {self: true}) &&
            !ref.location.nativeElement.childElementCount
        );
    }

    private isHovered(element: Element): boolean {
        const host = this.dropdownHost()?.nativeElement || this.el;
        // Match the dropdown's own content zone, not the host's, so overlays (e.g. a dialog) don't count as hovered
        const zone = this.directive.ref()?.injector.get(TuiActiveZone, null);
        const hovered = host.contains(element);
        const child = !this.el.contains(element) && !!zone?.contains(element);

        return hovered || child;
    }
}
