import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, type Locator, test} from '@playwright/test';
import {
    TUI_DROPDOWN_MOBILE_LOCATORS,
    TUI_TEXTFIELD_LOCATORS,
} from '@taiga-ui/testing/locators';

import {TUI_PLAYWRIGHT_MOBILE} from '../../playwright.options';

test.describe('FloatingContainer', () => {
    test('stretches secondary action nested in tui-expand to full width', async ({
        page,
    }) => {
        await tuiGoto(page, DemoRoute.FloatingContainer);

        const example = new TuiDocumentationPagePO(page).getExample('#basic');

        await example.scrollIntoViewIfNeeded();
        await example.getByLabel('Floating visibility').check();
        await example.getByLabel('Second action visibility').check();

        await expect
            .soft(example.locator('[tuiFloatingContainer]'))
            .toHaveScreenshot('01-floating-container.png');
    });

    test('compact example does not produce horizontal scroll', async ({page}) => {
        await tuiGoto(page, DemoRoute.FloatingContainer);

        const example = new TuiDocumentationPagePO(page).getExample('#compact');

        await example.scrollIntoViewIfNeeded();

        const content = example.locator('.content');

        await expect(content).toBeVisible();

        // Retry until the lazily-rendered example settles: on the production build its
        // component styles stream in after the DOM, briefly leaving the footer full-width.
        await expect(async () => {
            const {scrollWidth, clientWidth} = await content.evaluate((el) => ({
                scrollWidth: el.scrollWidth,
                clientWidth: el.clientWidth,
            }));

            expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
        }).toPass({timeout: 15_000});
    });

    test('max width example fits narrow screen', async ({page}) => {
        await page.setViewportSize({width: 360, height: 740});
        await tuiGoto(page, DemoRoute.FloatingContainer);

        const example = new TuiDocumentationPagePO(page).getExample('#max-width');

        await example.scrollIntoViewIfNeeded();

        await expect
            .soft(example.locator('[tuiFloatingContainer]'))
            .toHaveScreenshot('02-floating-container-max-width-mobile.png');
    });

    test.describe('with side safe area', () => {
        const devices = [
            {
                name: 'iPhone Duo folded',
                viewport: {width: 466, height: 678},
                insets: {right: 84, bottom: 34},
            },
            {
                name: 'iPhone Duo folded landscape',
                viewport: {width: 678, height: 466},
                insets: {left: 84, bottom: 34},
            },
            {
                name: 'iPhone Duo unfolded landscape',
                viewport: {width: 951, height: 669},
                insets: {right: 84, bottom: 34},
            },
            {
                name: 'iPhone 17 landscape',
                viewport: {width: 874, height: 402},
                insets: {left: 62, right: 62, bottom: 20},
            },
        ] as const;

        const [folded] = devices;

        test.beforeEach(({browserName}) => {
            test.skip(
                browserName !== 'chromium',
                'Safe area emulation requires Chromium',
            );
        });

        test.describe('in DropdownMobile', () => {
            test.use(TUI_PLAYWRIGHT_MOBILE);

            test('keeps actions of full width container out of the safe area', async ({
                page,
            }) => {
                const cdp = await page.context().newCDPSession(page);
                const footer = page
                    .locator(TUI_DROPDOWN_MOBILE_LOCATORS.HOST)
                    .locator('[tuiFloatingContainer]');

                await tuiGoto(page, DemoRoute.Dropdown);
                await new TuiDocumentationPagePO(page)
                    .getExample('#mobile')
                    .locator(`${TUI_TEXTFIELD_LOCATORS.HOST}[multi]`)
                    .click();

                for (const {name, viewport, insets} of devices) {
                    await page.setViewportSize(viewport);
                    await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets: {}});

                    const gaps = await getSafeAreaGaps(footer, {});

                    await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets});
                    await expect
                        .poll(async () => getSafeAreaGaps(footer, insets), {
                            message: name,
                        })
                        .toEqual(gaps);
                }
            });
        });

        test('keeps actions of full width page out of the safe area', async ({page}) => {
            const cdp = await page.context().newCDPSession(page);
            const footer = page.locator('#page [tuiFloatingContainer]');

            await tuiGoto(page, DemoRoute.FloatingContainer);
            await new TuiDocumentationPagePO(page)
                .getExample('#compact')
                .locator('[tuiFloatingContainer]')
                .evaluate((element) => {
                    const layout = document.createElement('div');

                    layout.id = 'page';
                    layout.style.cssText = 'position: fixed; inset: 0; padding: 0 1rem';
                    layout.append(element);
                    document.body.append(layout);
                });

            for (const {name, viewport, insets} of devices) {
                await page.setViewportSize(viewport);
                await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets: {}});

                const gaps = await getSafeAreaGaps(footer, {});

                await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets});
                await expect
                    .poll(async () => getSafeAreaGaps(footer, insets), {message: name})
                    .toEqual(gaps);
            }
        });

        test('does not add safe area on top of SheetDialog', async ({page}) => {
            const cdp = await page.context().newCDPSession(page);
            const footer = page.locator('tui-sheet-dialog [tuiFloatingContainer]');

            await page.setViewportSize(folded.viewport);
            await tuiGoto(page, DemoRoute.FloatingContainer);
            await new TuiDocumentationPagePO(page)
                .getExample('#sheet')
                .getByRole('button', {name: 'Show'})
                .click();

            const gaps = await getSafeAreaGaps(footer, {});

            await cdp.send('Emulation.setSafeAreaInsetsOverride', {
                insets: folded.insets,
            });
            await expect
                .poll(async () => getSafeAreaGaps(footer, folded.insets))
                .toEqual(gaps);
        });

        test('keeps actions of narrow container in place', async ({page}) => {
            const cdp = await page.context().newCDPSession(page);

            await cdp.send('Emulation.setSafeAreaInsetsOverride', {
                insets: folded.insets,
            });
            await page.setViewportSize(folded.viewport);
            await tuiGoto(page, DemoRoute.FloatingContainer);

            const footer = new TuiDocumentationPagePO(page)
                .getExample('#compact')
                .locator('[tuiFloatingContainer]');

            const button = footer.getByRole('button', {name: 'Next'});

            await footer.scrollIntoViewIfNeeded();

            await expect
                .poll(async () => {
                    const [footerRight = 0, buttonRight = 0] = await Promise.all(
                        [footer, button].map(async (element) =>
                            element.evaluate(
                                (node) => node.getBoundingClientRect().right,
                            ),
                        ),
                    );

                    return footerRight - buttonRight;
                })
                .toBe(0);
        });
    });
});

async function getSafeAreaGaps(
    footer: Locator,
    {left = 0, right = 0}: {left?: number; right?: number},
): Promise<number[]> {
    return footer.evaluate(
        (element, safeArea) => {
            const {paddingLeft, paddingRight} = getComputedStyle(element);
            const rect = element.getBoundingClientRect();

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
