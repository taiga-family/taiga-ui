import {DemoRoute} from '@demo/routes';
import {tuiGoto} from '@demo-playwright/utils';
import {expect, test} from '@playwright/test';

test.describe('NotificationService', () => {
    test.use({viewport: {width: 720, height: 720}});

    for (const inline of ['start', 'end']) {
        const direction = inline === 'start' ? 1 : -1;

        test(`slides from inline ${inline} in RTL`, async ({page}) => {
            await page.emulateMedia({reducedMotion: 'no-preference'});
            await page.goto(`${DemoRoute.Notification}/API?inline=${inline}`);
            await page
                .locator('tui-popups')
                .evaluate((el) => el.setAttribute('dir', 'rtl'));
            await page.addStyleTag({
                content:
                    'tui-notification-alert { animation-play-state: paused !important; }',
            });
            await page.locator('tui-doc-demo').getByText('Show popover').click();

            const offset = await page
                .locator('tui-notification-alert')
                .evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m41);

            expect(Math.sign(offset)).toBe(direction);
        });
    }

    test('is shown correctly', async ({page}) => {
        await tuiGoto(page, DemoRoute.Notification);
        const example = page.locator('#service');
        const showAlertButton = example.locator('button:has-text("Show string")').first();

        await showAlertButton.click();

        await expect
            .soft(page.locator('tui-notification-alert'))
            .toHaveScreenshot('01-alert.png');
    });

    test('notification with long label', async ({page}) => {
        await tuiGoto(
            page,
            `${DemoRoute.Notification}/API?label=long%20long%20long%20long%20long%20label`,
        );

        const demo = page.locator('tui-doc-demo');
        const showPopoverButton = demo.locator('button:has-text("Show popover")').first();

        await showPopoverButton.click();

        await expect
            .soft(page.locator('tui-notification-alert'))
            .toHaveScreenshot('02-alert-with-long-label.png');
    });
});
