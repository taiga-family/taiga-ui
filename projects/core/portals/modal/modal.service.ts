import {inject, Injectable, type Type} from '@angular/core';
import {TUI_LEAVE} from '@taiga-ui/cdk/directives/animated';
import {TuiPortal, type TuiPortalContext} from '@taiga-ui/cdk/portals';
import {TuiPopupService} from '@taiga-ui/core/portals/popup';
import {PolymorpheusComponent} from '@taiga-ui/polymorpheus';

import {TuiModalComponent} from './modal.component';

@Injectable()
export abstract class TuiModalService<T, K = void> extends TuiPortal<T, K> {
    protected abstract readonly content: Type<unknown>;
    protected readonly component = TuiModalComponent;

    constructor() {
        super(inject(TuiPopupService));
    }

    protected override add(
        component: PolymorpheusComponent<TuiModalComponent<T>>,
    ): () => void {
        const ref = this.service.add(component);
        const el: HTMLElement = ref.location.nativeElement;
        const release = releaseOnClose(ref.instance.context, el);

        el.closest('tui-root')?.firstElementChild?.setAttribute('inert', '');
        ref.instance.component.set(new PolymorpheusComponent(this.content));
        ref.changeDetectorRef.detectChanges();

        return () => {
            release();
            ref.instance.component.set(null);
            ref.changeDetectorRef.detectChanges();
            el.classList.add(TUI_LEAVE);

            Promise.allSettled(getAnimations(el))
                .then(async () =>
                    Promise.allSettled(
                        getAnimations(el.firstElementChild?.firstElementChild),
                    ),
                )
                .then(() => {
                    // Under zoneless + provideAnimations Angular's animation engine queues
                    // the modal removal but engine.flush never runs from a microtask, so
                    // the element stays in DOM with `tui-leave` class. Detach it manually.
                    ref.destroy();
                    el.remove();
                });
        };
    }
}

function releaseOnClose<T>(context: TuiPortalContext<T>, el: HTMLElement): () => void {
    const {$implicit, completeWith} = context;
    let active: HTMLElement | null = el;

    const release = (notify?: () => void): void => {
        const modal = active;

        if (!modal) {
            return;
        }

        active = null;
        modal.setAttribute('inert', '');

        if (!modal.parentElement?.querySelector(':scope > tui-modal:not([inert])')) {
            modal.closest('tui-root')?.firstElementChild?.removeAttribute('inert');
        }

        notify?.();
    };

    context.$implicit = {
        next: (value) => {
            if (active) {
                $implicit.next(value);
            }
        },
        error: (error: unknown) => release(() => $implicit.error(error)),
        complete: () => release(() => $implicit.complete()),
    };
    context.completeWith = (value) => release(() => completeWith(value));

    return release;
}

function getAnimations(el?: Element | null): ReadonlyArray<Promise<unknown>> {
    return el?.getAnimations?.().map(async ({finished}) => finished) || [];
}
