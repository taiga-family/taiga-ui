import {
    afterNextRender,
    ChangeDetectionStrategy,
    Component,
    ElementRef,
    inject,
    viewChild,
    viewChildren,
} from '@angular/core';
import {takeUntilDestroyed, toSignal} from '@angular/core/rxjs-interop';
import {WA_WINDOW} from '@ng-web-apis/common';
import {WaResizeObserver} from '@ng-web-apis/resize-observer';
import {TUI_TRUE_HANDLER} from '@taiga-ui/cdk/constants';
import {TuiAnimated} from '@taiga-ui/cdk/directives/animated';
import {tuiCloseWatcher, tuiZonefull} from '@taiga-ui/cdk/observables';
import {type TuiPortalContext} from '@taiga-ui/cdk/portals';
import {tuiInjectElement} from '@taiga-ui/cdk/utils/dom';
import {TuiButton} from '@taiga-ui/core/components/button';
import {TuiScrollRef} from '@taiga-ui/core/components/scrollbar';
import {TUI_DIALOGS_CLOSE} from '@taiga-ui/core/portals/dialog';
import {injectContext, PolymorpheusOutlet} from '@taiga-ui/polymorpheus';
import {
    exhaustMap,
    filter,
    fromEvent,
    isObservable,
    map,
    merge,
    of,
    startWith,
    Subject,
    take,
} from 'rxjs';

import {
    type TuiSheetDialogContext,
    type TuiSheetDialogOptions,
} from './sheet-dialog.options';
import {TuiSheetDialogClose} from './sheet-dialog-close.directive';

const REQUIRED_ERROR = new Error(ngDevMode ? 'Required dialog was dismissed' : '');

@Component({
    selector: 'tui-sheet-dialog',
    imports: [PolymorpheusOutlet, TuiButton, WaResizeObserver],
    templateUrl: './sheet-dialog.template.html',
    styleUrl: './sheet-dialog.style.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
    hostDirectives: [
        TuiAnimated,
        TuiScrollRef,
        {directive: TuiSheetDialogClose, outputs: ['tuiSheetDialogClose']},
    ],
    host: {
        '[attr.data-appearance]': 'context.appearance',
        '[attr.data-zone-bottom]': '"var(--tui-background-elevation-1)"',
        '[class._bar]': 'context.bar',
        '[class._closeable]': 'context.closable',
        '[style.--t-outer-aspect-ratio]': 'outerAspectRatio()',
        '[style.--tui-offset.px]': 'context.offset',
        '(click.self)': 'close$.next()',
        '(document:touchstart.passive.zoneless)': 'interacted = true',
        '(tuiSheetDialogClose)': 'close$.next()',
        '(wheel.passive.zoneless)': 'interacted = true',
    },
})
export class TuiSheetDialogComponent {
    private readonly stops = viewChildren('stops', {read: ElementRef});
    private readonly sheet = viewChild('sheet', {read: ElementRef});
    private readonly el = tuiInjectElement();
    private readonly win = inject(WA_WINDOW);

    protected readonly outerAspectRatio = toSignal(
        fromEvent(this.win, 'resize').pipe(
            startWith(null),
            map(() => this.win.outerWidth / (this.win.outerHeight || 1)),
        ),
        {requireSync: true},
    );

    protected readonly context: TuiSheetDialogContext = {
        ...injectContext<TuiPortalContext<TuiSheetDialogOptions>>(),
        scrollTo: (index, behavior) => this.scrollTo(index, behavior),
    };

    protected readonly close$ = new Subject<void>();
    protected interacted = false;
    protected readonly $ = merge(
        this.close$,
        tuiCloseWatcher(),
        inject(TUI_DIALOGS_CLOSE).pipe(map(TUI_TRUE_HANDLER)),
    )
        .pipe(
            tuiZonefull(),
            exhaustMap(() => {
                if (isObservable(this.context.closable)) {
                    if (this.el.scrollTop <= 0) {
                        this.el.scrollTo({top: this.initial, behavior: 'smooth'});
                    }

                    return this.context.closable.pipe(take(1));
                }

                return of(this.context.closable);
            }),
            filter(Boolean),
            takeUntilDestroyed(),
        )
        .subscribe(() => this.close());

    constructor() {
        afterNextRender(() => this.onResize());
    }

    public get initial(): number {
        return this.context.closable ? this.getTop(this.context.initial) : 0;
    }

    // Re-pin async content to the initial snap; mandatory scroll-snap jumps to the bottom otherwise.
    protected onResize(): void {
        if (!this.interacted) {
            this.el.scrollTop = this.initial;
        }
    }

    private close(): void {
        if (this.context.required) {
            this.context.$implicit.error(REQUIRED_ERROR);
        } else {
            this.context.$implicit.complete();
        }
    }

    private scrollTo(index: number, behavior: ScrollBehavior = 'smooth'): void {
        this.interacted = true;
        this.el.scrollTo({top: this.getTop(index), behavior});
    }

    private getTop(index: number): number {
        const tops = this.stops().map(({nativeElement}) => nativeElement.offsetTop);
        const top = this.sheet()?.nativeElement.offsetTop ?? 0;

        return tops.concat(top)[Math.min(Math.max(index, 0), tops.length)] ?? 0;
    }
}
