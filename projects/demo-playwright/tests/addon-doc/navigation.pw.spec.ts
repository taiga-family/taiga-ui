import {DemoRoute} from '@demo/routes';
import {tuiGoto} from '@demo-playwright/utils';
import {expect, type Page, test} from '@playwright/test';

test.describe('Navigation', () => {
    test.use({viewport: {width: 1080, height: 600}});

    test('getting started / [light mode]', async ({page, browserName}) => {
        test.skip(
            browserName !== 'chromium',
            // TODO: why does this test keep failing in safari
            'This feature is only relevant in Chrome',
        );

        await tuiGoto(page, DemoRoute.GettingStarted, {
            hideHeader: false,
            hideVersionManager: true,
        });
        const sideNavigation = page.locator('tui-doc-navigation');

        await expect(sideNavigation).toBeVisible();
        await expect(sideNavigation).toHaveScreenshot(
            '01-tui-doc-navigation-light-mode.png',
        );
    });

    test('getting started / [dark mode]', async ({page, browserName}) => {
        test.skip(
            browserName !== 'chromium',
            // TODO: why does this test keep failing in safari
            'This feature is only relevant in Chrome',
        );

        await tuiGoto(page, DemoRoute.GettingStarted, {
            hideHeader: false,
            enableNightMode: true,
            hideVersionManager: true,
        });
        const sideNavigation = page.locator('tui-doc-navigation');

        await expect(sideNavigation).toBeVisible();

        await expect(sideNavigation).toHaveScreenshot(
            '02-tui-doc-navigation-dark-mode.png',
        );
    });

    test.describe('anchor links navigation works', () => {
        test('selects the active example on the first visit to an anchor', async ({
            page,
        }) => {
            await page.setViewportSize({width: 1920, height: 900});
            await tuiGoto(page, `${DemoRoute.InputDate}#validation`, {hideHeader: false});

            const current = page.locator(
                'tui-doc-toc a._active[aria-current="location"]',
            );

            await expect(current).toHaveText('Validation');

            await page.locator('tui-doc-toc a[href$="#format"]').click();

            await expect(current).toHaveText('Format');

            await page.locator('tui-doc-toc a[href$="#basic"]').click();

            await expect(current).toHaveText('Basic');
        });

        test('ScrollSpy follows native targets before observer delivery', async ({
            page,
            browserName,
        }) => {
            test.skip(browserName !== 'chromium', 'Requires native scroll target groups');
            await page.setViewportSize({width: 1920, height: 900});
            await page.addInitScript(() => {
                document.addEventListener('tui-example', (event) =>
                    event.stopImmediatePropagation(),
                );
            });
            await tuiGoto(page, DemoRoute.InputDate, {hideHeader: false});

            const nav = page.locator('tui-doc-toc nav');

            await expect(nav).toHaveCSS('scroll-target-group', 'auto');
            await expect(nav.locator('._active')).toHaveCount(0);

            for (const id of ['validation', 'format', 'basic']) {
                await nav.locator(`a[href$="#${id}"]`).click();
                await expect(page).toHaveURL(new RegExp(`#${id}$`));
                await expect(nav.locator('a:target-current')).toHaveAttribute(
                    'href',
                    new RegExp(`#${id}$`),
                );
                await expectHighlight(page, id);
            }
        });

        for (const fallback of [false, true]) {
            test(`ScrollSpy keeps one current link with ${fallback ? 'fallback' : 'default'} styles`, async ({
                page,
            }) => {
                await page.setViewportSize({width: 1920, height: 900});
                await tuiGoto(page, DemoRoute.InputDate, {hideHeader: false});
                await page.addStyleTag({
                    content: `
                        tui-doc-toc nav { ${fallback ? 'scroll-target-group: none !important' : ''} }
                        tui-doc-example { block-size: 140px; overflow: clip; }
                        tui-doc-example#validation { block-size: 1200px; }
                    `,
                });

                const current = page.locator('tui-doc-toc nav [aria-current="location"]');

                for (const [target, top, id] of [
                    ['validation', 64, 'validation'],
                    ['validation', -500, 'value-transformer'],
                    ['validation', 64, 'validation'],
                    ['custom-dropdown', 64, 'custom-dropdown'],
                ] as const) {
                    await page
                        .locator(`tui-doc-example#${target}`)
                        .evaluate((element, offset) => {
                            window.scrollBy({
                                top: element.getBoundingClientRect().top - offset,
                                behavior: 'instant',
                            });
                        }, top);
                    await expect(current).toHaveAttribute('href', new RegExp(`#${id}$`));
                    await expectHighlight(page, id);
                }

                await page.addStyleTag({
                    content:
                        'html { overflow-anchor: none } #calendar-customization { display: none }',
                });
                await expect(current).toHaveText('Validation');
                await expectHighlight(page, 'validation');
            });
        }

        // TODO: migrate
        test.skip('scroll to "tui-doc-example"', async ({page, browserName}) => {
            // TODO: why does this test keep failing in safari

            test.skip(
                browserName !== 'chromium',
                'This feature is only relevant in Chrome',
            );

            await tuiGoto(page, `${DemoRoute.Input}#table`);

            await expect(page.locator('#table')).toBeInViewport();
        });

        test('scroll after click on link with anchor', async ({page, browserName}) => {
            await page.setViewportSize({width: 1300, height: 500});

            test.skip(
                browserName !== 'chromium',
                // TODO: why does this test keep failing in safari
                'This feature is only relevant in Chrome',
            );

            const isProprietary = process.env['PROPRIETARY'] === 'true';
            // eslint-disable-next-line playwright/no-conditional-in-test
            const anchor = `a[href$="${isProprietary ? encodeURIComponent('Основной-компонент') : 'root-component'}"]`;

            await tuiGoto(
                page,
                `${DemoRoute.GettingStarted}/${isProprietary ? 'Ручное' : 'Manual'}`,
            );

            await page.locator(`tui-doc-toc ${anchor}`).click();
            await expect(page.locator(`tui-doc-example ${anchor}`)).toBeInViewport();
        });
    });
});

async function expectHighlight(page: Page, id: string): Promise<void> {
    const links = page.locator('tui-doc-toc nav a');

    await expect
        .poll(async () =>
            links.evaluateAll((items) =>
                items
                    .filter((item) => getComputedStyle(item).fontWeight === '700')
                    .map((item) => item.getAttribute('href')?.split('#').pop()),
            ),
        )
        .toEqual([id]);
}
