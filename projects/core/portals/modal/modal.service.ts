import {inject, Injectable, type Type} from '@angular/core';
import {TUI_LEAVE} from '@taiga-ui/cdk/directives/animated';
import {TuiPortal} from '@taiga-ui/cdk/portals';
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
        const host = el.parentElement;
        const rootContent = el.closest('tui-root')?.firstElementChild;
        const {context} = ref.instance;
        const {$implicit} = context;
        let closing = false;

        const close = (notify?: () => void): void => {
            if (closing) {
                return;
            }

            closing = true;

            // Content can request closure during its initial change detection.
            Promise.resolve().then(async () => {
                ref.instance.component.set(null);
                ref.changeDetectorRef.detectChanges();
                el.classList.add(TUI_LEAVE);

                await Promise.allSettled(getAnimations(el));
                await Promise.allSettled(
                    getAnimations(el.firstElementChild?.firstElementChild),
                );

                // Detach explicitly in case Angular's animation engine queues the removal.
                el.remove();

                if (!host?.querySelector(':scope > tui-modal')) {
                    rootContent?.removeAttribute('inert');
                }

                ref.destroy();
                notify?.();
            });
        };

        rootContent?.setAttribute('inert', '');
        ref.instance.context = {
            ...context,
            $implicit: {
                next: (value) => {
                    if (!closing) {
                        $implicit.next(value);
                    }
                },
                error: (error: unknown) => close(() => $implicit.error(error)),
                complete: () => close(() => $implicit.complete()),
            },
            completeWith: (value) => close(() => context.completeWith(value)),
        };
        ref.instance.component.set(new PolymorpheusComponent(this.content));
        ref.changeDetectorRef.detectChanges();

        return close;
    }
}

function getAnimations(el?: Element | null): ReadonlyArray<Promise<unknown>> {
    return el?.getAnimations?.().map(async ({finished}) => finished) || [];
}
