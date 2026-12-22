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

    test.describe('with side safe area', () => {
        test.use({viewport: {width: 678, height: 466}});

        test.beforeEach(async ({page, browserName}) => {
            test.skip(browserName !== 'chromium', 'Safe area is emulated through CDP');

            const cdp = await page.context().newCDPSession(page);

            await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets: {left: 84}});
            await tuiGoto(page, DemoRoute.Navigation);
        });

        test('keeps header content out of the safe area', async ({page}) => {
            const cdp = await page.context().newCDPSession(page);
            const header = new TuiDocumentationPagePO(page)
                .getExample('#full')
                .locator('header[tuiNavigationHeader]');

            await expect(header).toHaveCSS('padding-left', `${8 + 84}px`);
            await expect(header).toHaveCSS('padding-right', '8px');

            await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets: {right: 84}});

            await expect(header).toHaveCSS('padding-right', `${8 + 84}px`);
            await expect(header).toHaveCSS('padding-left', '8px');
        });

        test('keeps aside content out of the safe area', async ({page}) => {
            const cdp = await page.context().newCDPSession(page);
            const aside = new TuiDocumentationPagePO(page)
                .getExample('#full')
                .locator('aside[tuiNavigationAside]');

            const item = aside.locator('[tuiAsideItem]').first();
            const itemWidth = await getWidth(item);

            await expect.poll(async () => getGap(aside, item, 'left')).toBe(8 + 84);
            expect(await getWidth(aside)).toBe(48 + 84);
            expect(await getWidth(item)).toBe(itemWidth);

            await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets: {right: 84}});

            await expect.poll(async () => getGap(aside, item, 'left')).toBe(8);
            expect(await getWidth(aside)).toBe(48);
        });

        test('keeps aside content out of the safe area in RTL', async ({page}) => {
            const cdp = await page.context().newCDPSession(page);
            const aside = new TuiDocumentationPagePO(page)
                .getExample('#full')
                .locator('aside[tuiNavigationAside]');

            const item = aside.locator('[tuiAsideItem]').first();

            await page.evaluate(() =>
                document.documentElement.setAttribute('dir', 'rtl'),
            );
            await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets: {right: 84}});

            await expect.poll(async () => getGap(aside, item, 'right')).toBe(8 + 84);
            expect(await getWidth(aside)).toBe(48 + 84);
        });

        test('keeps main content out of the safe area', async ({page}) => {
            const cdp = await page.context().newCDPSession(page);
            const documentation = new TuiDocumentationPagePO(page);
            const withAside = documentation.getExample('#full').locator('main');
            const withoutAside = documentation
                .getExample('#subheader-compact')
                .locator('main');

            await expect
                .poll(async () =>
                    getGap(
                        withoutAside,
                        withoutAside.locator(':scope > *').first(),
                        'left',
                    ),
                )
                .toBe(24 + 84);
            await expect
                .poll(async () =>
                    getGap(withAside, withAside.locator(':scope > *').first(), 'left'),
                )
                .toBe(24);

            await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets: {right: 84}});

            await expect
                .poll(async () =>
                    getGap(withAside, withAside.locator(':scope > *').first(), 'right'),
                )
                .toBe(24 + 84);

            await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets: {bottom: 34}});

            await expect(withAside).toHaveCSS('border-bottom-width', `${24 + 34}px`);
        });

        test('keeps header below the status bar', async ({page}) => {
            const cdp = await page.context().newCDPSession(page);
            const header = new TuiDocumentationPagePO(page)
                .getExample('#full')
                .locator('header[tuiNavigationHeader]');

            const button = header.locator(':scope > :first-child');

            await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets: {top: 82}});

            await expect
                .poll(async () => {
                    const [outer, inner] = await Promise.all([
                        header.boundingBox(),
                        button.boundingBox(),
                    ]);

                    return [
                        Math.round(outer?.height ?? 0),
                        Math.round((inner?.y ?? 0) - (outer?.y ?? 0)),
                    ];
                })
                .toEqual([48 + 82, 8 + 82]);
        });

        test('keeps drawer content out of the safe area', async ({page}) => {
            const example = new TuiDocumentationPagePO(page).getExample('#full');
            const cdp = await page.context().newCDPSession(page);

            await example.scrollIntoViewIfNeeded();
            await example.locator('button[tuiNavigationDrawer]').click();

            const drawer = example.locator('.custom-portal > ng-component');
            const option = drawer.locator('[tuiOption]').first();

            await expect(option).toBeVisible();
            await expect.poll(async () => getGap(drawer, option, 'left')).toBe(8 + 84);
            expect(await getWidth(drawer)).toBe(230 + 84);

            await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets: {right: 84}});

            await expect.poll(async () => getGap(drawer, option, 'left')).toBe(8);
            expect(await getWidth(drawer)).toBe(230);
        });

        test('keeps open drawer under the header when the top inset changes', async ({
            page,
        }) => {
            const example = new TuiDocumentationPagePO(page).getExample('#full');
            const header = example.locator('header[tuiNavigationHeader]');
            const drawer = example.locator('.custom-portal > ng-component');
            const cdp = await page.context().newCDPSession(page);

            await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets: {top: 82}});
            await example.evaluate((element) => element.scrollIntoView({block: 'start'}));
            await example.locator('button[tuiNavigationDrawer]').click();
            await expect(drawer).toBeVisible();
            await expect.poll(async () => getOffsetBelow(header, drawer)).toBe(0);

            await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets: {}});

            await expect.poll(async () => getOffsetBelow(header, drawer)).toBe(0);
        });
    });
});

async function getGap(
    parent: Locator,
    child: Locator,
    side: 'left' | 'right',
): Promise<number> {
    const [p, c] = await Promise.all([parent.boundingBox(), child.boundingBox()]);

    return !p || !c
        ? Number.NaN
        : Math.round(side === 'left' ? c.x - p.x : p.x + p.width - c.x - c.width);
}

async function getWidth(locator: Locator): Promise<number> {
    return Math.round((await locator.boundingBox())?.width ?? 0);
}

async function getOffsetBelow(top: Locator, bottom: Locator): Promise<number> {
    const [t, b] = await Promise.all([top.boundingBox(), bottom.boundingBox()]);

    return !t || !b ? Number.NaN : Math.round(b.y - t.y - t.height);
}
