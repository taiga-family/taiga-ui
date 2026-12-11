import {coerceElement} from '@angular/cdk/coercion';
import {isPlatformBrowser} from '@angular/common';
import {
    DestroyRef,
    effect,
    type ElementRef,
    inject,
    INJECTOR,
    isSignal,
    PLATFORM_ID,
    type Signal,
    signal,
    untracked,
    type WritableSignal,
} from '@angular/core';
import {WA_WINDOW} from '@ng-web-apis/common';

type WithValue = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

export function tuiValue(
    input:
        | ElementRef<WithValue>
        | Signal<ElementRef<WithValue> | undefined>
        | Signal<WithValue | undefined>
        | WithValue,
    injector = inject(INJECTOR),
): WritableSignal<string> {
    const win = injector.get<any>(WA_WINDOW);

    if (!win.tuiInputPatched && isPlatformBrowser(injector.get(PLATFORM_ID))) {
        win.tuiInputPatched = true;

        patch(win.HTMLInputElement.prototype);
        patch(win.HTMLInputElement.prototype, 'valueAsNumber');
        patch(win.HTMLInputElement.prototype, 'valueAsDate');
        patch(win.HTMLTextAreaElement.prototype);
        patch(win.HTMLSelectElement.prototype);
    }

    let element = isSignal(input) ? undefined : coerceElement(input);
    let cleanup = (): void => {};
    const options = {injector};
    const value = signal(element?.value || '');

    const process = (el: WithValue): (() => void) => {
        const update = (): void => untracked(() => value.set(el.value));

        el.addEventListener('input', update, {capture: true});
        el.addEventListener('tui-input', update, {capture: true});

        return (): void => {
            el.removeEventListener('input', update, {capture: true});
            el.removeEventListener('tui-input', update, {capture: true});
        };
    };

    injector.get(DestroyRef).onDestroy(() => cleanup());

    if (isSignal(input)) {
        effect(() => {
            element = coerceElement(input());
            cleanup();

            if (element && !element.matches('select[multiple]')) {
                value.set(element.value);
                cleanup = process(element);
            }
        }, options);
    } else if (element && !element.matches('select[multiple]')) {
        cleanup = process(element);
    }

    effect(() => {
        const v = value();

        /**
         * select[multiple] elements have value of first selected option,
         * but there could be more, setting value resets other selected options
         */
        if (element?.matches('select[multiple]') || element?.value === v) {
            return;
        }

        if (element?.matches(':focus') && 'selectionStart' in element && element.value) {
            const {selectionStart, selectionEnd} = element;

            /**
             * After programmatic updates of input's value, caret is automatically placed at the end –
             * revert to the previous position
             */
            element.value = v;

            try {
                element.setSelectionRange(selectionStart, selectionEnd);
            } catch {
                // Only certain types of inputs support setSelectionRange, so we need to catch the error for unsupported ones
            }
        } else if (element) {
            element.value = v;
        }
    }, options);

    return value;
}

function patch(
    prototype: WithValue,
    key: 'value' | 'valueAsDate' | 'valueAsNumber' = 'value',
): void {
    const set = Object.getOwnPropertyDescriptor(prototype, key)?.set;

    if (!set) {
        return;
    }

    Object.defineProperty(prototype, key, {
        set(this: WithValue, value: Date | number | string | null) {
            const previous = this.value;

            set.call(this, value);

            if (previous !== this.value) {
                this.dispatchEvent(
                    new CustomEvent('tui-input', {detail: this.value, bubbles: true}),
                );
            }
        },
    });
}
