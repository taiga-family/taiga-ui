import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, type Locator, type Page, test} from '@playwright/test';

test.describe('Drawer', () => {
    test.beforeEach(({browserName}) => {
        test.skip(browserName !== 'chromium', 'Safe area is emulated through CDP');
    });

    for (const {dir, outer, inner} of [
        {dir: 'ltr', outer: {right: 84}, inner: {left: 84}},
        {dir: 'rtl', outer: {left: 84}, inner: {right: 84}},
    ] as const) {
        test(`keeps content out of the safe area at the screen edge (${dir})`, async ({
            page,
        }) => {
            const cdp = await page.context().newCDPSession(page);
            const content = await openDrawer(page, dir, {width: 678, height: 466});

            const gaps = await Promise.all(
                content.map(async (element) => getSafeAreaGaps(element, {})),
            );

            await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets: outer});
            await expect
                .poll(async () =>
                    Promise.all(
                        content.map(async (element) => getSafeAreaGaps(element, outer)),
                    ),
                )
                .toEqual(gaps);
        });

        test(`keeps content out of the safe area at the inner edge (${dir})`, async ({
            page,
        }) => {
            const cdp = await page.context().newCDPSession(page);
            const content = await openDrawer(page, dir, {width: 466, height: 678});

            await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets: inner});

            for (const element of content) {
                await expect
                    .poll(async () =>
                        Math.min(...(await getSafeAreaGaps(element, inner))),
                    )
                    .toBeGreaterThanOrEqual(0);
            }
        });
    }
});

async function openDrawer(
    page: Page,
    dir: 'ltr' | 'rtl',
    viewport: {width: number; height: number},
): Promise<Locator[]> {
    const drawer = page.locator('tui-drawer');

    await page.setViewportSize(viewport);
    await tuiGoto(page, DemoRoute.Drawer);
    await page.evaluate((direction) => {
        document.documentElement.dir = direction;
    }, dir);
    await new TuiDocumentationPagePO(page)
        .getExample('#full')
        .getByRole('button', {name: 'Toggle'})
        .click();

    return [
        drawer.locator('header'),
        drawer.locator('tui-scrollbar > .t-content > .t-content'),
        drawer.locator('footer'),
    ];
}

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
