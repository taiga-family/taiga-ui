import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, type Locator, type Page, test} from '@playwright/test';

import {TUI_PLAYWRIGHT_ANDROID_USER_AGENT} from '../../playwright.options';

test.describe('PdfViewer', () => {
    test.describe('with side safe area', () => {
        test.use({
            userAgent: TUI_PLAYWRIGHT_ANDROID_USER_AGENT,
            viewport: {width: 678, height: 466},
        });

        test.beforeEach(async ({page, browserName}) => {
            test.skip(browserName !== 'chromium', 'Safe area is emulated through CDP');

            const cdp = await page.context().newCDPSession(page);

            await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets: {left: 84}});
            await tuiGoto(page, DemoRoute.PdfViewer);
        });

        test('keeps controls and document out of the safe area', async ({page}) => {
            const cdp = await page.context().newCDPSession(page);
            const viewer = await openViewer(page, '#basic');
            const content = viewer.locator('tui-app-bar button, [tuiTitle], iframe');

            for (const {viewport, insets} of [
                {viewport: {width: 678, height: 466}, insets: {left: 84}},
                {viewport: {width: 466, height: 678}, insets: {right: 84}},
            ]) {
                await page.setViewportSize(viewport);
                await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets});
                await expect
                    .poll(async () => getHorizontalBounds(viewer), {
                        message: JSON.stringify(insets),
                    })
                    .toEqual([0, viewport.width]);
                await expect
                    .poll(
                        async () =>
                            Promise.all(
                                (await content.all()).map(async (element) =>
                                    getSafeAreaOverlap(element, insets),
                                ),
                            ),
                        {message: JSON.stringify(insets)},
                    )
                    .toEqual([0, 0, 0, 0]);
            }
        });

        test('fits the sheet', async ({page}) => {
            const viewer = await openViewer(page, '#with-responsive-dialog');
            const sheet = page.locator('tui-sheet-dialog');

            await expect
                .poll(async () => getHorizontalBounds(viewer))
                .toEqual(await getHorizontalBounds(sheet));
        });
    });

    test.describe('with top safe area', () => {
        test.use({
            userAgent: TUI_PLAYWRIGHT_ANDROID_USER_AGENT,
            viewport: {width: 466, height: 678},
        });

        test('keeps app bar below the status bar', async ({page, browserName}) => {
            test.skip(browserName !== 'chromium', 'Safe area is emulated through CDP');

            const cdp = await page.context().newCDPSession(page);

            await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets: {top: 82}});
            await tuiGoto(page, DemoRoute.PdfViewer);

            const title = (await openViewer(page, '#basic')).locator(
                'tui-app-bar [tuiTitle]',
            );

            await expect
                .poll(async () =>
                    title.evaluate((node) =>
                        Math.round(node.getBoundingClientRect().top),
                    ),
                )
                .toBeGreaterThanOrEqual(82);
        });
    });
});

async function openViewer(page: Page, example: string): Promise<Locator> {
    await new TuiDocumentationPagePO(page)
        .getExample(example)
        .getByRole('button', {name: 'Open'})
        .click();

    const viewer = page.locator('tui-pdf-viewer');

    await expect(viewer.locator('iframe')).toBeVisible();

    return viewer;
}

async function getHorizontalBounds(element: Locator): Promise<[number, number]> {
    return element.evaluate((node): [number, number] => {
        const {left, right} = node.getBoundingClientRect();

        return [Math.round(left), Math.round(right)];
    });
}

async function getSafeAreaOverlap(
    element: Locator,
    {left = 0, right = 0}: {left?: number; right?: number},
): Promise<number> {
    return element.evaluate(
        (node, safeArea) => {
            const rect = node.getBoundingClientRect();

            return Math.round(
                Math.max(0, safeArea.left - rect.left) +
                    Math.max(0, rect.right - innerWidth + safeArea.right),
            );
        },
        {left, right},
    );
}
