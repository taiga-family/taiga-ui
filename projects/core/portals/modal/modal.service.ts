import {inject, Injectable, type Type} from '@angular/core';
import {TUI_LEAVE} from '@taiga-ui/cdk/directives/animated';
import {TuiPortal} from '@taiga-ui/cdk/portals';
import {tuiPx} from '@taiga-ui/cdk/utils/miscellaneous';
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

        el.closest('tui-root')?.firstElementChild?.setAttribute('inert', '');
        ref.instance.component.set(new PolymorpheusComponent(this.content));
        ref.changeDetectorRef.detectChanges();

        return () => {
            const scrollTop = el.firstElementChild?.scrollTop ?? 0;

            if (scrollTop > 0) {
                el.style.setProperty('--t-scrolled', tuiPx(scrollTop));
            }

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
                    el.closest('tui-root')?.firstElementChild?.removeAttribute('inert');
                    ref.destroy();
                    el.remove();
                });
        };
    }
}

function getAnimations(el?: Element | null): ReadonlyArray<Promise<unknown>> {
    return el?.getAnimations?.().map(async ({finished}) => finished) || [];
}
