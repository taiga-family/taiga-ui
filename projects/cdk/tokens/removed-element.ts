import {isPlatformBrowser} from '@angular/common';
import {inject, InjectionToken, PLATFORM_ID, RendererFactory2} from '@angular/core';
import {map, of, share, startWith, Subject, switchMap, timer} from 'rxjs';

// TODO: Remove when fixed: https://issues.chromium.org/issues/41484175
export const TUI_REMOVED_ELEMENT = new InjectionToken(
    ngDevMode ? 'TUI_REMOVED_ELEMENT' : '',
    {
        factory: () => {
            if (!isPlatformBrowser(inject(PLATFORM_ID))) {
                return of<Element | null>(null);
            }

            const element$ = new Subject<Element | null>();
            const renderer = inject(RendererFactory2).createRenderer(null, null);
            const proto = Object.getPrototypeOf((renderer as any).delegate ?? renderer);
            const {removeChild} = proto;

            proto.removeChild = function (...args: any[]): void {
                element$.next(args[1]);
                removeChild.apply(this, args);
            };

            return element$.pipe(
                startWith(null),
                switchMap((element) =>
                    timer(0).pipe(
                        map(() => null),
                        startWith(element),
                    ),
                ),
                share(),
            );
        },
    },
);
