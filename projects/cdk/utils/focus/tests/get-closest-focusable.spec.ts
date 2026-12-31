import {tuiGetClosestFocusable} from '@taiga-ui/cdk';

describe('tuiGetClosestFocusable', () => {
    it('returns null if root has no document', () => {
        const root = {} as unknown as Node;
        const divElement = document.createElement('div');

        expect(tuiGetClosestFocusable({initial: divElement, root})).toBeNull();
    });

    it('returns closest focusable going backwards', () => {
        const root = document.createElement('div');
        const buttonElement = document.createElement('button');
        const divElement = document.createElement('div');

        root.appendChild(buttonElement);
        root.appendChild(divElement);
        document.body.appendChild(root);

        expect(tuiGetClosestFocusable({initial: divElement, root, previous: true})).toBe(
            buttonElement,
        );

        document.body.removeChild(root);
    });

    it('returns closest focusable going forwards', () => {
        const root = document.createElement('div');
        const buttonElement = document.createElement('button');
        const divElement = document.createElement('div');

        root.appendChild(divElement);
        root.appendChild(buttonElement);
        document.body.appendChild(root);

        expect(tuiGetClosestFocusable({initial: divElement, root})).toBe(buttonElement);

        document.body.removeChild(root);
    });

    it('skips a button with a negative tabindex when going forwards', () => {
        const root = document.createElement('div');
        const excluded = document.createElement('button');
        const included = document.createElement('button');

        excluded.tabIndex = -2;
        root.append(excluded, included);

        expect(tuiGetClosestFocusable({initial: root, root})).toBe(included);
    });

    it('returns null if there is no focusable elements', () => {
        const root = document.createElement('div');
        const divElement = document.createElement('div');

        root.appendChild(divElement);
        document.body.appendChild(root);

        expect(tuiGetClosestFocusable({initial: divElement, root})).toBeNull();

        document.body.removeChild(root);
    });
});
