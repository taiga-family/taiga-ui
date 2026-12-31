import {tuiIsRtl} from '@taiga-ui/cdk';

describe('tuiIsRtl', () => {
    it('defaults to LTR when no direction is set', () => {
        expect(tuiIsRtl(document.createElement('div'))).toBe(false);
    });

    it('uses the nearest explicit direction on the element or its ancestors', () => {
        const outer = document.createElement('div');
        const inner = document.createElement('div');
        const button = document.createElement('button');

        outer.append(inner);
        inner.append(button);
        outer.dir = 'rtl';
        expect(tuiIsRtl(button)).toBe(true);

        inner.dir = 'ltr';
        expect(tuiIsRtl(button)).toBe(false);

        button.dir = 'rtl';
        expect(tuiIsRtl(button)).toBe(true);
    });
});
