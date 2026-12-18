import {DemoRoute} from '@demo/routes';
import {tuiGoto} from '@demo-playwright/utils';
import {expect, test} from '@playwright/test';

test('centers NotificationMiddle below the top safe area', async ({
    browserName,
    page,
}) => {
    test.skip(browserName !== 'chromium', 'Safe area emulation requires Chromium');

    const notification = page.locator('tui-notification-middle');

    await tuiGoto(page, `${DemoRoute.NotificationMiddle}/API`);
    await page.getByRole('button', {name: 'Show', exact: true}).click();
    await expect(notification).toBeVisible();

    const cdp = await page.context().newCDPSession(page);

    for (const [height, top] of [
        [700, 0],
        [700, 48],
        [200, 48],
    ] as const) {
        await page.setViewportSize({width: 750, height});
        await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets: {top}});

        await expect
            .poll(async () =>
                notification.evaluate((element, safeAreaTop) => {
                    const {y, height: notificationHeight} =
                        element.getBoundingClientRect();

                    const availableHeight = window.innerHeight - safeAreaTop;
                    const expectedTop =
                        safeAreaTop + (availableHeight - notificationHeight) / 2;

                    return y - expectedTop;
                }, top),
            )
            .toBeCloseTo(0, 0);
    }
});
