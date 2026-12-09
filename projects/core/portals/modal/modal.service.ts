import {type ComponentRef, inject, Injectable, type Type} from '@angular/core';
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
        const rootContent = el.closest('tui-root')?.firstElementChild;
        const {context} = ref.instance;
        const {$implicit} = context;
        let remove: (() => Promise<void>) | null = this.removeModal.bind(
            this,
            ref,
            rootContent,
        );

        const close = (notify?: () => void): void => {
            const cleanup = remove;

            // A saved dialog context should not retain the component after closing.
            remove = null;

            if (cleanup) {
                // Content can request closure during its initial change detection.
                Promise.resolve().then(cleanup).then(notify);
            }
        };

        rootContent?.setAttribute('inert', '');
        ref.instance.context = {
            ...context,
            $implicit: {
                next: (value) => {
                    if (remove) {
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

    private async removeModal(
        ref: ComponentRef<TuiModalComponent<T>>,
        rootContent?: Element | null,
    ): Promise<void> {
        const el: HTMLElement = ref.location.nativeElement;
        const host = el.parentElement;

        ref.instance.component.set(null);
        ref.changeDetectorRef.detectChanges();
        el.classList.add(TUI_LEAVE);

        await Promise.allSettled(getAnimations(el));
        await Promise.allSettled(getAnimations(el.firstElementChild?.firstElementChild));

        // Detach explicitly in case Angular's animation engine queues the removal.
        el.remove();

        if (!host?.querySelector(':scope > tui-modal')) {
            rootContent?.removeAttribute('inert');
        }

        ref.destroy();
    }
}

function getAnimations(el?: Element | null): ReadonlyArray<Promise<unknown>> {
    return (
        el
            ?.getAnimations?.()
            .filter(({effect}) =>
                Number.isFinite(effect?.getComputedTiming().endTime ?? 0),
            )
            .map(async ({finished}) => finished) ?? []
    );
}
