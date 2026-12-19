import {DemoRoute} from '@demo/routes';
import {
    TuiDocumentationApiPagePO,
    TuiDocumentationPagePO,
    tuiGoto,
} from '@demo-playwright/utils';
import {expect, type Locator, test} from '@playwright/test';

import {TUI_PLAYWRIGHT_MOBILE} from '../../../playwright.options';

test.describe('ActionBar', () => {
    test.use(TUI_PLAYWRIGHT_MOBILE);

    test('works', async ({page}) => {
        await tuiGoto(page, DemoRoute.ActionBar);

        const api = new TuiDocumentationApiPagePO(page);
        const example = page.locator('#size--m');
        const showActionBarButton = example.locator('label').first();

        await showActionBarButton.click();
        const actionBarExample = page.locator('tui-action-bar');

        await api.hideContent();
        await api.prepareBeforeScreenshot();

        await expect.soft(actionBarExample).toHaveScreenshot('01-actions-bar-mobile.png');

        const more = actionBarExample.locator('button:has-text("More")');

        await more.click();

        await api.hideContent();
        await api.prepareBeforeScreenshot();

        await expect
            .soft(actionBarExample)
            .toHaveScreenshot('01-action-bar-mobile-expanded.png');
    });

    test('stays out of side safe areas', async ({page, browserName}) => {
        test.skip(browserName !== 'chromium', 'Safe area is emulated through CDP');

        const cdp = await page.context().newCDPSession(page);
        const actionBar = page.locator('tui-action-bar');

        await tuiGoto(page, DemoRoute.ActionBar);
        await new TuiDocumentationPagePO(page)
            .getExample('#size--s')
            .getByRole('button', {name: 'Show ActionBar'})
            .click();

        for (const {viewport, insets} of [
            {viewport: {width: 466, height: 678}, insets: {right: 84}},
            {viewport: {width: 678, height: 466}, insets: {left: 84}},
        ]) {
            await page.setViewportSize(viewport);
            await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets});
            await expect
                .poll(async () => getSafeAreaOverlap(actionBar, insets), {
                    message: JSON.stringify(insets),
                })
                .toBe(0);
        }
    });
});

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
