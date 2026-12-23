import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, test} from '@playwright/test';

import {TUI_PLAYWRIGHT_MOBILE} from '../../../playwright.options';

test.describe('Toast', () => {
    test.use(TUI_PLAYWRIGHT_MOBILE);

    test('should show toast in mobile resolution', async ({page}) => {
        await tuiGoto(page, DemoRoute.Toast);

        const documentationPage = new TuiDocumentationPagePO(page);
        const example = documentationPage.getExample('#service');

        await example.locator('button:has-text("String")').click();

        const toast = page.locator('tui-toast');

        await expect(toast).toBeVisible();

        await page.waitForTimeout(500);

        await expect(page).toHaveScreenshot('toast-mobile.png');
    });

    test('should center the toast within an asymmetric safe area', async ({
        browserName,
        page,
    }) => {
        test.skip(browserName !== 'chromium', 'Safe area emulation requires Chromium');

        const viewport = {width: 500, height: 200};
        const rightInset = 84;

        await page.setViewportSize(viewport);
        await tuiGoto(page, `${DemoRoute.Toast}/API?autoClose=0`);

        const cdp = await page.context().newCDPSession(page);

        await cdp.send('Emulation.setSafeAreaInsetsOverride', {
            insets: {left: 0, right: rightInset},
        });
        await page.getByRole('button', {name: 'Show toast', exact: true}).click();

        const toast = page.locator('tui-toast [tuiToast]');
        const safeAreaCenterX = (viewport.width - rightInset) / 2;

        await expect
            .poll(async () =>
                toast.evaluate((element) => {
                    const {left, right} = element.getBoundingClientRect();

                    return (left + right) / 2;
                }),
            )
            .toBeCloseTo(safeAreaCenterX, 1);

        await new TuiDocumentationPagePO(page).prepareBeforeScreenshot();
        await expect(page).toHaveScreenshot('toast-asymmetric-safe-area.png');
    });

    test('should keep a wide interactive toast inside the safe area', async ({
        browserName,
        page,
    }) => {
        test.skip(browserName !== 'chromium', 'Safe area emulation requires Chromium');

        const viewport = {width: 500, height: 250};
        const rightInset = 84;

        await page.setViewportSize(viewport);
        await tuiGoto(page, DemoRoute.Toast);

        const cdp = await page.context().newCDPSession(page);

        await cdp.send('Emulation.setSafeAreaInsetsOverride', {
            insets: {left: 0, right: rightInset},
        });

        const docPage = new TuiDocumentationPagePO(page);
        const example = docPage.getExample('#service');

        await example.getByRole('button', {name: 'Template', exact: true}).click();

        const toast = page.locator('tui-toast').getByRole('link');

        await toast.evaluate((element) => {
            element.textContent =
                'Browse the source code, examples, and contribution guidelines for the Taiga UI component library on GitHub';
        });

        await expect
            .poll(async () =>
                toast.evaluate((element) => element.getBoundingClientRect().right),
            )
            .toBeLessThanOrEqual(viewport.width - rightInset);
        await expect
            .poll(async () =>
                toast.evaluate((element) => element.getBoundingClientRect().left),
            )
            .toBeGreaterThanOrEqual(0);

        await docPage.hideContent();
        await expect(page).toHaveScreenshot('wide-interactive-toast-safe-area.png');
    });

    for (const [block, edge] of [
        ['start', 'top'],
        ['end', 'bottom'],
    ] as const) {
        test(`should cap the ${edge} offset at 5.25rem including the safe area`, async ({
            browserName,
            page,
        }) => {
            test.skip(
                browserName !== 'chromium',
                'Safe area emulation requires Chromium',
            );

            await tuiGoto(page, `${DemoRoute.Toast}/API?block=${block}&autoClose=0`);
            await page.getByRole('button', {name: 'Show toast', exact: true}).click();

            const toast = page.locator('tui-toast [tuiToast]');
            const cdp = await page.context().newCDPSession(page);

            for (const [inset, offset] of [
                [0, 20],
                [44, 64],
                [80, 84],
                [100, 84],
            ]) {
                await cdp.send('Emulation.setSafeAreaInsetsOverride', {
                    insets: {[edge]: inset},
                });

                await expect
                    .poll(
                        async () =>
                            toast.evaluate((element, viewportEdge) => {
                                const {top, bottom} = element.getBoundingClientRect();

                                return viewportEdge === 'top'
                                    ? top
                                    : globalThis.innerHeight - bottom;
                            }, edge),
                        {
                            message: `Toast ${edge} offset with a ${inset}px safe area inset`,
                        },
                    )
                    .toBe(offset);
            }
        });
    }
});
