import {DOCUMENT} from '@angular/common';
import {computed, Directive, inject, InjectionToken, input} from '@angular/core';
import {toObservable} from '@angular/core/rxjs-interop';
import {tuiIfMap, tuiTypedFromEvent, tuiZoneOptimized} from '@taiga-ui/cdk/observables';
import {tuiInjectElement} from '@taiga-ui/cdk/utils/dom';
import {tuiGetFocused} from '@taiga-ui/cdk/utils/focus';
import {tuiIsPresent} from '@taiga-ui/cdk/utils/miscellaneous';
import {tuiAsDriver, TuiDriver} from '@taiga-ui/core/classes';
import {
    debounce,
    distinctUntilChanged,
    filter,
    map,
    type Observable,
    of,
    share,
    skip,
    startWith,
    switchMap,
    timer,
} from 'rxjs';

// Shared, so that a key press does not cost time for every hint on the page
const TUI_KEYBOARD_FOCUSED = new InjectionToken<Observable<Element | null>>(
    ngDevMode ? 'TUI_KEYBOARD_FOCUSED' : '',
    {
        factory: () => {
            const doc = inject(DOCUMENT);

            return tuiTypedFromEvent(doc, 'keydown', {capture: true}).pipe(
                map(() => tuiGetFocused(doc)),
                switchMap((previous) =>
                    tuiTypedFromEvent(doc, 'keyup').pipe(
                        map(() => tuiGetFocused(doc)),
                        filter(
                            (focused): focused is Element =>
                                !!focused && focused !== previous,
                        ),
                        switchMap((focused) =>
                            tuiTypedFromEvent(focused, 'blur').pipe(
                                map(() => null),
                                startWith(focused),
                            ),
                        ),
                        startWith(null),
                    ),
                ),
                distinctUntilChanged(),
                share(),
            );
        },
    },
);

@Directive({
    selector: '[tuiHintDescribe]',
    providers: [tuiAsDriver(TuiHintDescribe)],
})
export class TuiHintDescribe extends TuiDriver {
    private readonly doc = inject(DOCUMENT);
    private readonly el = tuiInjectElement();
    private readonly focused$ = inject(TUI_KEYBOARD_FOCUSED);

    protected readonly element = computed((id = this.id()) =>
        id ? this.doc.querySelector(`#${id}`) || this.el : this.el,
    );

    public readonly id = input<string | null | undefined>('', {alias: 'tuiHintDescribe'});
    public readonly type = 'hint';

    protected readonly stream$ = toObservable(this.id).pipe(
        distinctUntilChanged(),
        tuiIfMap(() => this.focused$, tuiIsPresent),
        map((focused) => !!focused && focused === this.element()),
        debounce((visible) => (visible ? timer(1000) : of(null))),
        startWith(false),
        distinctUntilChanged(),
        skip(1),
        tuiZoneOptimized(),
    );

    constructor() {
        super((subscriber) => this.stream$.subscribe(subscriber));
    }
}
