import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, type Locator, test} from '@playwright/test';

import {
    TUI_PLAYWRIGHT_MOBILE,
    TUI_PLAYWRIGHT_MOBILE_VIEWPORT_WIDTH,
} from '../../../playwright.options';

const SAFE_AREA_INSET = 84;

async function getCenterX(locator: Locator): Promise<number> {
    return locator.evaluate(async (element) => {
        await Promise.all(element.getAnimations().map(async ({finished}) => finished));

        const {left, width} = element.getBoundingClientRect();

        return left + width / 2;
    });
}

test.describe('NotificationMiddle', () => {
    test.use(TUI_PLAYWRIGHT_MOBILE);

    for (const [side, insets] of [
        ['right', {left: 0, right: SAFE_AREA_INSET}],
        ['left', {left: SAFE_AREA_INSET, right: 0}],
    ] as const) {
        test(`should center the notification in the safe area with a ${side} inset`, async ({
            browserName,
            page,
        }) => {
            test.skip(
                browserName !== 'chromium',
                'Safe area emulation requires Chromium',
            );

            await tuiGoto(page, `${DemoRoute.NotificationMiddle}/API`);

            const cdp = await page.context().newCDPSession(page);

            await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets});
            await page.getByRole('button', {name: 'Show', exact: true}).click();

            const notification = page.locator('tui-notification-middle');
            const safeAreaCenterX =
                (TUI_PLAYWRIGHT_MOBILE_VIEWPORT_WIDTH + insets.left - insets.right) / 2;

            await expect
                .poll(async () => getCenterX(notification))
                .toBeCloseTo(safeAreaCenterX, 1);

            await new TuiDocumentationPagePO(page).prepareBeforeScreenshot();
            await expect(page).toHaveScreenshot(
                `notification-middle-${side}-safe-area.png`,
            );
        });
    }
});
