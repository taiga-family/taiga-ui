import {DOCUMENT} from '@angular/common';
import {inject, InjectionToken, NgZone} from '@angular/core';
import {WA_WINDOW} from '@ng-web-apis/common';
import {tuiTypedFromEvent, tuiZonefreeScheduler} from '@taiga-ui/cdk/observables';
import {tuiGetActualTarget, tuiGetDocumentOrShadowRoot} from '@taiga-ui/cdk/utils/dom';
import {tuiIsFocusable} from '@taiga-ui/cdk/utils/focus';
import {
    distinctUntilChanged,
    filter,
    map,
    merge,
    type Observable,
    of,
    repeat,
    share,
    startWith,
    switchMap,
    take,
    takeUntil,
    timer,
    withLatestFrom,
} from 'rxjs';

import {TUI_REMOVED_ELEMENT} from './removed-element';

// Checks if focusout event should be considered leaving active zone
function isValidFocusout(target: any, removedElement: Element | null = null): boolean {
    const tabIndex = target.getAttribute('tabindex');

    return (
        // Not due to switching tabs/going to DevTools
        tuiGetDocumentOrShadowRoot(target).activeElement !== target &&
        // Not due to button/input becoming disabled or under disabled fieldset
        !target.matches(':disabled') &&
        // Not due to element being removed from DOM
        !removedElement?.contains(target) &&
        // Not due to scrollable element became non-scrollable
        ((tabIndex !== null && Number.parseInt(tabIndex, 10) < 0) ||
            tuiIsFocusable(target))
    );
}

function shadowRootActiveElement(root: Document): Observable<EventTarget | null> {
    return merge(
        tuiTypedFromEvent(root, 'focusin').pipe(map(({target}) => target)),
        tuiTypedFromEvent(root, 'focusout').pipe(
            filter(
                ({target, relatedTarget}) => !!relatedTarget && isValidFocusout(target),
            ),
            map(({relatedTarget}) => relatedTarget),
        ),
    );
}

/**
 * Active element on the document for ActiveZone
 */
export const TUI_ACTIVE_ELEMENT = new InjectionToken<Observable<EventTarget | null>>(
    ngDevMode ? 'TUI_ACTIVE_ELEMENT' : '',
    {
        factory: () => {
            const removedElement$ = inject(TUI_REMOVED_ELEMENT);
            const win = inject(WA_WINDOW);
            const doc = inject(DOCUMENT);
            const zone = inject(NgZone);
            const focusout$ = tuiTypedFromEvent(win, 'focusout', {capture: true});
            const focusin$ = tuiTypedFromEvent(win, 'focusin', {capture: true});
            const blur$ = tuiTypedFromEvent(win, 'blur');
            const mousedown$ = tuiTypedFromEvent(win, 'mousedown');
            const mouseup$ = tuiTypedFromEvent(win, 'mouseup');
            const pointerdown$ = tuiTypedFromEvent(win, 'pointerdown');
            const pointercancel$ = tuiTypedFromEvent(win, 'pointercancel');

            return merge(
                focusout$.pipe(
                    takeUntil(pointerdown$.pipe(filter((e) => !e.defaultPrevented))),
                    repeat({delay: () => merge(mouseup$, pointercancel$)}),
                    withLatestFrom(removedElement$),
                    filter(([event, removedElement]) =>
                        isValidFocusout(tuiGetActualTarget(event), removedElement),
                    ),
                    map(([{relatedTarget}]) => relatedTarget),
                ),
                blur$.pipe(
                    map(() => doc.activeElement),
                    filter((element) => !!element?.matches('iframe')),
                ),
                focusin$.pipe(
                    switchMap((event) => {
                        const target = tuiGetActualTarget(event);
                        const root = tuiGetDocumentOrShadowRoot(target) || doc;

                        return root === doc
                            ? of(target)
                            : shadowRootActiveElement(root as Document).pipe(
                                  startWith(target),
                              );
                    }),
                ),
                mousedown$.pipe(
                    map(tuiGetActualTarget),
                    switchMap((target) =>
                        !doc.activeElement || doc.activeElement === doc.body
                            ? of(target)
                            : focusout$.pipe(
                                  take(1),
                                  map(() => target),
                                  takeUntil(timer(0, tuiZonefreeScheduler(zone))),
                              ),
                    ),
                ),
            ).pipe(distinctUntilChanged(), share());
        },
    },
);
