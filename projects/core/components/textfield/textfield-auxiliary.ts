import {
    type AbstractType,
    computed,
    effect,
    inject,
    type OutputRef,
    type OutputRefSubscription,
    type Signal,
} from '@angular/core';

import {TuiTextfieldComponent} from './textfield.component';

type Listen = <V>(output: OutputRef<V>, handler: (value: V) => void) => void;

export function tuiInjectAuxiliary<T>(
    predicate: (auxiliary: any, index: number) => boolean,
): Signal<T | null> {
    const {auxiliaries} = inject(TuiTextfieldComponent);

    return computed(() => (auxiliaries().find(predicate) ?? null) as T | null);
}

/** Listeners subscribe after `configure` returns, so model writes during setup are ignored. */
export function tuiSyncAuxiliary<T>(
    type: AbstractType<T>,
    configure: (auxiliary: T, listen: Listen) => void,
): Signal<T | null> {
    const auxiliary = tuiInjectAuxiliary<T>((x) => x instanceof type);

    effect((onCleanup) => {
        const target = auxiliary();

        if (target) {
            const pending: Array<() => OutputRefSubscription> = [];

            configure(target, (output, handler) => {
                pending.push(() => output.subscribe(handler));
            });

            for (const subscribe of pending) {
                const sub = subscribe();

                onCleanup(() => sub.unsubscribe());
            }
        }
    });

    return auxiliary;
}
