import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, type Locator, test} from '@playwright/test';

test.describe('Navigation', () => {
    test('Show settings in aside', async ({page, browserName}) => {
        test.skip(
            browserName !== 'chromium',
            // TODO: why does this test keep failing in safari
            'This feature is only relevant in Chrome',
        );

        await tuiGoto(page, DemoRoute.Navigation);
        const example = new TuiDocumentationPagePO(page).getExample('#full');

        await example.scrollIntoViewIfNeeded();

        await expect.soft(example).toHaveScreenshot('01-navigation.png');

        await example.locator('[automation-id="setting"]').hover();

        await expect.soft(example).toHaveScreenshot('02-navigation.png');
    });

    test('Show hint in aside', async ({page, browserName}) => {
        test.skip(
            browserName !== 'chromium',
            // TODO: why does this test keep failing in safari
            'This feature is only relevant in Chrome',
        );

        await tuiGoto(page, DemoRoute.Navigation);
        const example = new TuiDocumentationPagePO(page).getExample('#full');

        await example.scrollIntoViewIfNeeded();
        await page.waitForTimeout(300);

        await example.locator('[automation-id="hint"]').hover();

        await expect.soft(example).toHaveScreenshot('03-navigation.png');
    });

    test('A12y', async ({page, browserName}) => {
        test.skip(
            browserName !== 'chromium',
            // TODO: why does this test keep failing in safari
            'This feature is only relevant in Chrome',
        );

        await tuiGoto(page, DemoRoute.Navigation);
        const example = new TuiDocumentationPagePO(page).getExample('#full');

        await example.scrollIntoViewIfNeeded();
        await example.locator('aside footer button').nth(1).click();

        await expect.soft(example).toHaveScreenshot('04-navigation.png');

        await example.locator('[automation-id="setting"]').focus();
        await page.keyboard.press('Enter');

        await expect.soft(example).toHaveScreenshot('05-navigation.png');

        await example.locator('[automation-id="hint"]').focus();
        await page.keyboard.press('Tab');
        await page.keyboard.press('Space');

        await expect.soft(example).toHaveScreenshot('06-navigation.png');
    });

    test('with InputSearch opens', async ({page}) => {
        await tuiGoto(page, DemoRoute.Navigation);

        const example = page.locator('#input-search');
        const input = example.locator('input').first();

        await input.focus();

        await expect.soft(page).toHaveScreenshot('01-input-search.png');
    });

    test('with InputSearch closes', async ({page}) => {
        await tuiGoto(page, DemoRoute.Navigation);

        const example = new TuiDocumentationPagePO(page).getExample('#input-search');
        const input = example.locator('input').first();

        await input.focus();
        await page.locator('tui-input-search-content[tuiTheme="dark"]').click();

        await expect.soft(example).toHaveScreenshot('02-input-search.png');
    });

    test.describe('InputSearch with safe area', () => {
        test.use({viewport: {width: 678, height: 466}});

        test.beforeEach(async ({page, browserName}) => {
            test.skip(browserName !== 'chromium', 'Safe area is emulated through CDP');

            const cdp = await page.context().newCDPSession(page);

            await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets: {left: 84}});
            await tuiGoto(page, DemoRoute.Navigation);
        });

        test('keeps search out of the safe area', async ({page}) => {
            const cdp = await page.context().newCDPSession(page);
            const search = page.locator('tui-input-search-content');
            const content = [
                search.locator('tui-textfield'),
                search.locator('tui-search-history button').first(),
            ];

            await new TuiDocumentationPagePO(page)
                .getExample('#input-search')
                .locator('input')
                .first()
                .focus();

            for (const {viewport, insets} of [
                {viewport: {width: 678, height: 466}, insets: {left: 84}},
                {viewport: {width: 466, height: 678}, insets: {right: 84}},
                {viewport: {width: 402, height: 874}, insets: {top: 62}},
            ]) {
                await page.setViewportSize(viewport);
                await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets});
                await expect
                    .poll(
                        async () =>
                            Promise.all(
                                content.map(async (element) =>
                                    getSafeAreaOverlap(element, insets),
                                ),
                            ),
                        {message: JSON.stringify(insets)},
                    )
                    .toEqual([0, 0]);
            }
        });

        test('keeps search centered when it fits', async ({page}) => {
            const viewport = {width: 951, height: 669};
            const cdp = await page.context().newCDPSession(page);
            const field = page.locator('tui-input-search-content tui-textfield');

            await page.setViewportSize(viewport);
            await new TuiDocumentationPagePO(page)
                .getExample('#input-search')
                .locator('input')
                .first()
                .focus();

            const width = await field.evaluate(
                (element) => element.getBoundingClientRect().width,
            );

            for (const insets of [{left: 44}, {right: 44}]) {
                await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets});
                await expect
                    .poll(async () => field.boundingBox(), {
                        message: JSON.stringify(insets),
                    })
                    .toMatchObject({x: (viewport.width - width) / 2, width});
            }
        });

        test('scrolls results within the remaining height', async ({page}) => {
            const cdp = await page.context().newCDPSession(page);
            const input = new TuiDocumentationPagePO(page)
                .getExample('#input-search')
                .locator('input')
                .first();

            const scrollbar = page.locator('tui-input-search-content tui-scrollbar');
            const last = scrollbar.locator('[tuiCell]').last();

            await cdp.send('Emulation.setSafeAreaInsetsOverride', {
                insets: {top: 82, bottom: 34},
            });
            await input.focus();
            await page.keyboard.type('a');
            await last.waitFor();
            await scrollbar.evaluate((element) =>
                element.scrollTo({top: element.scrollHeight}),
            );

            await expect
                .poll(async () =>
                    last.evaluate((element) => element.getBoundingClientRect().bottom),
                )
                .toBeLessThanOrEqual(466 - 34);
        });
    });
});

async function getSafeAreaOverlap(
    element: Locator,
    {left = 0, right = 0, top = 0}: {left?: number; right?: number; top?: number},
): Promise<number> {
    return element.evaluate(
        (node, safeArea) => {
            const rect = node.getBoundingClientRect();

            return Math.round(
                Math.max(0, safeArea.left - rect.left) +
                    Math.max(0, rect.right - innerWidth + safeArea.right) +
                    Math.max(0, safeArea.top - rect.top),
            );
        },
        {left, right, top},
    );
}
