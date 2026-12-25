import {DemoRoute} from '@demo/routes';

import {markdownRoute} from '../src/pages/app/utils/markdown-route';

describe('Markdown twin route of a demo page', () => {
    it('keeps the route of a page', () => {
        expect(markdownRoute(DemoRoute.Tabs)).toBe(DemoRoute.Tabs);
    });

    it('keeps the root route', () => {
        expect(markdownRoute('')).toBe('');
    });

    it('sends a route a page declares itself to the twin of that page', () => {
        expect(markdownRoute(`${DemoRoute.Tabs}/API`)).toBe(DemoRoute.Tabs);
    });

    it('sends an open routable dialog to the twin of its page', () => {
        expect(markdownRoute(`${DemoRoute.DialogRoutable}/path/to/lazy`)).toBe(
            DemoRoute.DialogRoutable,
        );
    });
});
