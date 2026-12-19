import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, test} from '@playwright/test';

test.describe('Navigation', () => {
    test('drawer slides from the right in RTL', async ({page}) => {
        await page.emulateMedia({reducedMotion: 'no-preference'});
        await page.goto(DemoRoute.Navigation);
        const example = new TuiDocumentationPagePO(page).getExample('#full');

        await example.evaluate((el) => el.setAttribute('dir', 'rtl'));
        await page.addStyleTag({
            content: '.custom-portal > * { animation-play-state: paused !important; }',
        });
        await example.locator('[tuiNavigationDrawer]').click();

        const offset = await example
            .locator('.custom-portal > [tuiTheme]')
            .evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m41);

        expect(offset).toBeGreaterThan(0);
    });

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
});
