import {DestroyRef, inject} from '@angular/core';

// TODO: Replace with DestroyRef.destroyed after dropping Angular 19 support.
export function tuiInjectIsDestroyed(): () => boolean {
    let destroyed = false;

    inject(DestroyRef).onDestroy(() => {
        destroyed = true;
    });

    return () => destroyed;
}
