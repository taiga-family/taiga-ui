import {DemoRoute} from '@demo/routes';
import {TuiDocumentationApiPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, test} from '@playwright/test';

import {TUI_PLAYWRIGHT_MOBILE} from '../../../playwright.options';

test.describe('SheetDialog', () => {
    test.use(TUI_PLAYWRIGHT_MOBILE);

    test('centers the sheet as far as the safe area allows', async ({
        browserName,
        page,
    }) => {
        test.skip(browserName !== 'chromium', 'Safe area emulation requires Chromium');

        const viewport = {width: 760, height: 450};
        const sheet = page.locator('tui-sheet-dialog');

        await page.setViewportSize(viewport);
        await tuiGoto(page, `${DemoRoute.SheetDialog}/API`);
        await page.getByRole('button', {name: 'Click', exact: true}).click();

        const cdp = await page.context().newCDPSession(page);
        const width = await sheet.evaluate(
            (element) => element.getBoundingClientRect().width,
        );

        for (const [insets, expected] of [
            [{right: 44}, {x: (viewport.width - width) / 2, width}],
            [{right: 84}, {x: viewport.width - width - 84, width}],
            [
                {left: 84, right: 44},
                {x: 84, width: viewport.width - 84 - 44},
            ],
        ] as const) {
            await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets});
            await expect.poll(async () => sheet.boundingBox()).toMatchObject(expected);
        }

        await page.mouse.click(10, viewport.height / 2);
        await expect(sheet).toBeHidden();
    });

    test('mobile search keeps the icon and padding at inline start in RTL', async ({
        page,
    }) => {
        await tuiGoto(page, DemoRoute.SheetDialog);
        await page
            .locator('#app-bar')
            .getByRole('button', {name: 'Show', exact: true})
            .click();

        const search = page.getByPlaceholder('Search contacts');

        await search.evaluate((element) => element.setAttribute('dir', 'rtl'));
        await expect.soft(search).toHaveScreenshot('mobile-search-rtl.png');
        await expect(search).toHaveCSS('padding-inline-start', '30px');
        await expect(search).toHaveCSS('background-position-x', /100%|right/);
    });

    test('Close sheet by route navigation', async ({page}) => {
        await tuiGoto(page, DemoRoute.SheetDialog);
        await page.locator('tui-segmented a:has-text("API")').click();

        const example = new TuiDocumentationApiPagePO(page).demo;
        const button = example.locator('button:has-text("Click")');

        await button.click();
        await expect.soft(page).toHaveScreenshot('01-sheet-dialog.png');

        await page.evaluate(() => {
            history.back();
            history.back();
        });

        await expect.soft(page).toHaveScreenshot('02-sheet-dialog.png');
    });

    test('stays open on a scripted scroll to the top (no touch gesture)', async ({
        page,
    }) => {
        await tuiGoto(page, DemoRoute.SheetDialog);
        await page.locator('tui-segmented a:has-text("API")').click();

        const example = new TuiDocumentationApiPagePO(page).demo;

        await example.locator('button:has-text("Click")').click();

        const sheet = page.locator('tui-sheet-dialog');

        await expect(sheet).toBeVisible();

        // A scripted scroll to the top — scrollTo/scrollIntoView, a focus/tab, or
        // Playwright's implicit scrollIntoViewIfNeeded before a click — reaches the
        // top with no preceding touch and must not be mistaken for a dismiss.
        await page.evaluate(async () => {
            const el = document.querySelector('tui-sheet-dialog');

            if (!el) {
                return;
            }

            if (el.scrollTop <= 0 && el.scrollHeight > el.clientHeight) {
                el.scrollTop = 64;
                await new Promise((resolve) => {
                    setTimeout(resolve, 32);
                });
            }

            el.scrollTo({top: 0});
        });

        await page.waitForTimeout(600);
        await expect(sheet).toBeVisible();
    });
});
