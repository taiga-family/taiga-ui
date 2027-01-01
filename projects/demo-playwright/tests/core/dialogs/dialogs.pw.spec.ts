import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, type Locator, test} from '@playwright/test';

import {TUI_PLAYWRIGHT_MOBILE} from '../../../playwright.options';

test.describe('Dialog', () => {
    test('String', async ({page}) => {
        await tuiGoto(page, DemoRoute.Dialog);

        const documentationPagePO = new TuiDocumentationPagePO(page);
        const example = documentationPagePO.getExample('#string');

        await example.locator('button').first().click();
        await expect.soft(page).toHaveScreenshot('01-dialog-1.png');
        await page.locator('tui-dialog button').last().click();
        await example.locator('button').last().click();
        await expect.soft(page).toHaveScreenshot('01-dialog-2.png');
    });

    test('Directive', async ({page}) => {
        await tuiGoto(page, DemoRoute.Dialog);

        const documentationPagePO = new TuiDocumentationPagePO(page);
        const example = documentationPagePO.getExample('#directive');

        await example.locator('button').first().click();
        await expect.soft(page).toHaveScreenshot('02-dialog-1.png');
        await page.locator('tui-dialog button[type="submit"]').last().click();
        await expect.soft(page).toHaveScreenshot('02-dialog-2.png');
    });

    test('Component', async ({page}) => {
        await tuiGoto(page, DemoRoute.Dialog);

        const documentationPagePO = new TuiDocumentationPagePO(page);
        const example = documentationPagePO.getExample('#component');

        await example.locator('button').first().click();
        await expect.soft(page).toHaveScreenshot('03-dialog-1.png');
        await page.locator('tui-dialog button[type="submit"]').last().click();
        await expect.soft(page).toHaveScreenshot('03-dialog-2.png');
    });

    test('Confirmation', async ({page}) => {
        await tuiGoto(page, DemoRoute.Dialog);

        const documentationPagePO = new TuiDocumentationPagePO(page);
        const example = documentationPagePO.getExample('#confirmation');

        await example.locator('button').first().click();
        await expect.soft(page).toHaveScreenshot('04-dialog-1.png');
        await page.locator('tui-dialog input').fill('John');
        await page.locator('tui-dialog button').first().click();
        await expect.soft(page).toHaveScreenshot('04-dialog-2.png');
    });

    test('Closing', async ({page}) => {
        await tuiGoto(page, DemoRoute.Dialog);

        const documentationPagePO = new TuiDocumentationPagePO(page);
        const example = documentationPagePO.getExample('#closing');

        await example.locator('button').first().click();
        await expect.soft(page).toHaveScreenshot('05-dialog-1.png');
        await page.locator('tui-dialog button').last().click();
        await expect.soft(page).toHaveScreenshot('05-dialog-2.png');
    });

    test('Customization', async ({page}) => {
        await tuiGoto(page, DemoRoute.Dialog);

        const documentationPagePO = new TuiDocumentationPagePO(page);
        const example = documentationPagePO.getExample('#customization');

        await example.locator('button').first().click();
        await expect.soft(page).toHaveScreenshot('06-dialog-1.png');
        await page.locator('tui-dialog button').last().click();
        await example.locator('button').last().click();
        await expect.soft(page).toHaveScreenshot('06-dialog-2.png');
    });

    test.describe('Mobile', () => {
        test.use(TUI_PLAYWRIGHT_MOBILE);

        test('Confirm', async ({page}) => {
            await tuiGoto(page, DemoRoute.Confirm);

            const documentationPagePO = new TuiDocumentationPagePO(page);
            const example = documentationPagePO.getExample('#basic');

            await example.locator('button').first().click();
            await expect.soft(page).toHaveScreenshot('07-dialog-1.png');
        });

        test('Fullscreen keeps content out of side safe areas', async ({
            page,
            browserName,
        }) => {
            test.skip(browserName !== 'chromium', 'Safe area is emulated through CDP');

            const cdp = await page.context().newCDPSession(page);
            const content = [
                page.locator('tui-dialog [tuiHeader]'),
                page.locator('tui-dialog footer'),
            ];

            await tuiGoto(page, DemoRoute.Dialog);
            await new TuiDocumentationPagePO(page)
                .getExample('#fullscreen')
                .getByRole('button', {name: 'Show fullscreen'})
                .click();

            for (const {viewport, insets} of [
                {viewport: {width: 466, height: 678}, insets: {right: 84}},
                {viewport: {width: 678, height: 466}, insets: {left: 84}},
            ]) {
                await page.setViewportSize(viewport);
                await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets: {}});

                const gaps = await Promise.all(
                    content.map(async (element) => getSafeAreaGaps(element, {})),
                );

                await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets});
                await expect
                    .poll(
                        async () =>
                            Promise.all(
                                content.map(async (element) =>
                                    getSafeAreaGaps(element, insets),
                                ),
                            ),
                        {message: JSON.stringify(insets)},
                    )
                    .toEqual(gaps);
            }
        });

        test('Default stays out of side safe areas', async ({page, browserName}) => {
            test.skip(browserName !== 'chromium', 'Safe area is emulated through CDP');

            const cdp = await page.context().newCDPSession(page);
            const dialog = page.locator('tui-dialog');

            await tuiGoto(page, DemoRoute.Dialog);
            await new TuiDocumentationPagePO(page)
                .getExample('#directive')
                .getByRole('button', {name: 'Show dialog'})
                .click();

            for (const {viewport, insets} of [
                {viewport: {width: 466, height: 678}, insets: {right: 84}},
                {viewport: {width: 678, height: 466}, insets: {left: 84}},
            ]) {
                await page.setViewportSize(viewport);
                await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets});
                await expect
                    .poll(async () => getSafeAreaOverlap(dialog, insets), {
                        message: JSON.stringify(insets),
                    })
                    .toBe(0);
            }
        });

        test('Default stays centered with asymmetric safe area', async ({
            page,
            browserName,
        }) => {
            test.skip(browserName !== 'chromium', 'Safe area is emulated through CDP');

            const viewport = {width: 951, height: 669};

            await page.setViewportSize(viewport);
            await tuiGoto(page, DemoRoute.Dialog);

            const cdp = await page.context().newCDPSession(page);

            await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets: {right: 84}});
            await new TuiDocumentationPagePO(page)
                .getExample('#directive')
                .getByRole('button', {name: 'Show dialog'})
                .click();

            await expect
                .poll(async () =>
                    page.locator('tui-dialog').evaluate((element) => {
                        const {left, right} = element.getBoundingClientRect();

                        return (left + right) / 2;
                    }),
                )
                .toBeCloseTo(viewport.width / 2, 1);
        });

        test('Default keeps out of top and bottom safe areas', async ({
            page,
            browserName,
        }) => {
            test.skip(browserName !== 'chromium', 'Safe area is emulated through CDP');

            const cdp = await page.context().newCDPSession(page);
            const dialog = page.locator('tui-dialog');
            const scrollable = page.locator('tui-modal [tuiScrollRef]');
            const getRect = async (): Promise<DOMRect> =>
                dialog.evaluate((element) => element.getBoundingClientRect().toJSON());

            await page.setViewportSize({width: 466, height: 678});
            await tuiGoto(page, DemoRoute.Dialog);
            await cdp.send('Emulation.setSafeAreaInsetsOverride', {
                insets: {top: 82, bottom: 34},
            });
            await new TuiDocumentationPagePO(page)
                .getExample('#component')
                .getByRole('button', {name: 'Show dialog'})
                .click();

            await expect
                .poll(async () => getRect().then(({top, bottom}) => (top + bottom) / 2))
                .toBeCloseTo(678 / 2, 0);

            await dialog.evaluate((element) =>
                element.style.setProperty('min-block-size', '150vh'),
            );

            for (const {viewport, insets} of [
                {viewport: {width: 466, height: 678}, insets: {top: 82, bottom: 34}},
                {viewport: {width: 678, height: 466}, insets: {top: 0, bottom: 82}},
            ]) {
                await page.setViewportSize(viewport);
                await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets});

                await scrollable.evaluate((element) => element.scrollTo({top: 0}));
                await expect
                    .poll(async () => getRect().then(({top}) => top), {
                        message: JSON.stringify(insets),
                    })
                    .toBeGreaterThanOrEqual(insets.top);

                await scrollable.evaluate((element) =>
                    element.scrollTo({top: element.scrollHeight}),
                );
                await expect
                    .poll(async () => getRect().then(({bottom}) => bottom), {
                        message: JSON.stringify(insets),
                    })
                    .toBeLessThanOrEqual(viewport.height - insets.bottom);
            }
        });
    });

    test('Declarative dialog restores focus via button', async ({page}) => {
        await tuiGoto(page, DemoRoute.Dialog);

        const trigger = new TuiDocumentationPagePO(page)
            .getExample('#fullscreen')
            .getByRole('button', {name: 'Show fullscreen'});

        const modal = page.locator('tui-modal');

        await trigger.click();
        await expect(modal).toBeVisible();
        await modal.getByRole('button', {name: 'Got it'}).click();
        await expect(modal).not.toBeAttached();
        await expect(trigger).toBeFocused();
    });

    test('Declarative dialog restores focus via Escape', async ({page}) => {
        await tuiGoto(page, DemoRoute.Dialog);

        const trigger = new TuiDocumentationPagePO(page)
            .getExample('#fullscreen')
            .getByRole('button', {name: 'Show fullscreen'});

        const modal = page.locator('tui-modal');

        await trigger.click();
        await expect(modal).toBeVisible();
        await modal.getByRole('button', {name: 'Got it'}).focus();
        await page.keyboard.press('Escape');
        await expect(modal).not.toBeAttached();
        await expect(trigger).toBeFocused();
    });

    test('Inert', async ({page}) => {
        await tuiGoto(page, DemoRoute.Dialog);

        const documentationPagePO = new TuiDocumentationPagePO(page);
        const example = documentationPagePO.getExample('#directive');
        const root = page.locator('tui-root > .t-root-content').first();

        await expect(root).not.toHaveAttribute('inert');
        await example.locator('button').first().click();
        await expect(root).toHaveAttribute('inert');
        await page.locator('tui-dialog button').last().click();
        await expect(root).not.toHaveAttribute('inert');
    });
});

async function getSafeAreaGaps(
    element: Locator,
    {left = 0, right = 0}: {left?: number; right?: number},
): Promise<number[]> {
    return element.evaluate(
        (node, safeArea) => {
            const {paddingLeft, paddingRight} = getComputedStyle(node);
            const rect = node.getBoundingClientRect();

            return [
                Math.round(rect.left + Number.parseFloat(paddingLeft) - safeArea.left),
                Math.round(
                    innerWidth -
                        safeArea.right -
                        rect.right +
                        Number.parseFloat(paddingRight),
                ),
            ];
        },
        {left, right},
    );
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
