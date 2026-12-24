import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto, TuiTabsEO} from '@demo-playwright/utils';
import {expect, type Locator, test} from '@playwright/test';

const {describe, beforeEach} = test;

describe('Tabs', () => {
    test('animates the underline when returning from the last visible tab', async ({
        browserName,
        page,
    }) => {
        test.skip(
            browserName !== 'chromium',
            'Regression in Chromium anchor positioning',
        );

        await page.setViewportSize({width: 1500, height: 700});
        await page.emulateMedia({reducedMotion: 'no-preference'});
        await page.goto(DemoRoute.Tabs);

        const example = new TuiDocumentationPagePO(page).getExample('#tabs-with-more');
        const tabs = example.locator('tui-tabs');

        await tabs.evaluate((element: HTMLElement) => {
            let transitions = 0;

            element.addEventListener('transitionend', ({propertyName, pseudoElement}) => {
                if (propertyName === 'left' && pseudoElement === '::before') {
                    element.setAttribute(
                        'data-underline-transitions',
                        String(++transitions),
                    );
                }
            });
        });

        await tabs.getByRole('button', {name: 'Settings'}).click();
        await expect(tabs).toHaveAttribute('data-underline-transitions', '1');

        await tabs.getByRole('button', {name: 'Maps'}).click();
        await expect(tabs).toHaveAttribute('data-underline-transitions', '2');
    });

    describe('Examples', () => {
        beforeEach(async ({page}) => {
            await tuiGoto(page, DemoRoute.Tabs);
        });

        describe('closing', () => {
            let example!: Locator;
            let tabsPO!: TuiTabsEO;

            beforeEach(async ({page}) => {
                example = new TuiDocumentationPagePO(page).getExample('#closing');
                tabsPO = new TuiTabsEO(example.locator('tui-tabs-with-more'));

                await page.setViewportSize({width: 1500, height: 500});
                await example.scrollIntoViewIfNeeded();
            });

            test('closes dropdown after removing the last hidden tab', async ({page}) => {
                await expect(tabsPO.more).toBeVisible();

                await tabsPO.more.click();
                await expect(page.locator('tui-dropdown')).toBeVisible();

                await page
                    .locator('tui-dropdown button', {hasText: 'Item #3'})
                    .locator('tui-icon')
                    .click();

                await expect(page.locator('tui-dropdown')).not.toBeAttached();
                await expect(tabsPO.more).toBeHidden();
            });
        });

        describe('complex', () => {
            let example!: Locator;
            let tabsPO!: TuiTabsEO;
            let pagePO!: TuiDocumentationPagePO;

            beforeEach(async ({page}) => {
                pagePO = new TuiDocumentationPagePO(page);
                example = pagePO.getExample('#complex');
                tabsPO = new TuiTabsEO(example.locator('tui-tabs-with-more'));

                await pagePO.hideScrollbars();
                await example.scrollIntoViewIfNeeded();
            });

            test('no extra margin after the last tab', async ({page}) => {
                await page.setViewportSize({width: 1500, height: 500});

                await expect.soft(example).toHaveScreenshot('01-tabs-1.png');

                await page.locator('button:has-text("Collaborators")').click();

                await expect(page.locator('tui-dropdown')).toBeVisible();
                await expect.soft(example).toHaveScreenshot('01-tabs-2.png');

                await page.locator('button:has-text("Neil Innes")').click();

                await expect(example).toContainText('Currently active: Neil Innes');
                await expect(page.locator('tui-dropdown')).not.toBeAttached();
                await expect.soft(example).toHaveScreenshot('01-tabs-3.png');

                await page.setViewportSize({width: 560, height: 500});

                await expect.soft(example).toHaveScreenshot('01-tabs-4.png');

                await example.locator('tui-tabs-with-more .t-more').click();

                await expect(page.locator('tui-dropdown')).toBeVisible();
                await expect.soft(example).toHaveScreenshot('01-tabs-5.png');

                await page.keyboard.down('ArrowDown');
                await page.keyboard.down('Enter');

                await expect(example).toContainText('Currently active: John Cleese');
                await expect(page.locator('tui-dropdown')).not.toBeAttached();
                await expect.soft(example).toHaveScreenshot('01-tabs-6.png');

                await example.locator('tui-tabs-with-more .t-more').click();
                await expect(page.locator('tui-dropdown')).toBeVisible();

                await page.locator('button:has-text("Collaborators")').nth(1).focus();
                await page.keyboard.down('Enter');

                // Flaky without this in CI (mostly under load)
                await page.waitForTimeout(100);

                // Still previous one
                await expect(example).toContainText('Currently active: John Cleese');
                await expect(page.locator('tui-dropdown')).toHaveCount(2);
                await expect.soft(example).toHaveScreenshot('01-tabs-7.png');

                await page.locator('button:has-text("Neil Innes")').nth(0).focus();
                await page.keyboard.down('Enter');

                await expect(example).toContainText('Currently active: Neil Innes');
                await expect(page.locator('tui-dropdown')).not.toBeAttached();
                await expect.soft(example).toHaveScreenshot('01-tabs-8.png');
            });

            test('shows only a single dropdown for the nested item (with [tuiDropdown]) inside more section', async ({
                page,
                browserName,
            }) => {
                test.skip(
                    browserName !== 'chromium',
                    // TODO: bug https://github.com/taiga-family/taiga-ui/issues/9836
                    'This feature is only relevant in Chrome',
                );

                await page.setViewportSize({width: 550, height: 700});

                await expect(tabsPO.more).toBeVisible();

                await tabsPO.more.click();
                await tabsPO.getMoreOption('Eric Idle').click();
                await tabsPO.more.click();
                await tabsPO.getMoreOption('Collaborators').click();

                await expect(page.locator('tui-dropdown')).toHaveCount(2);
                await expect
                    .soft(page)
                    .toHaveScreenshot('tabs-dropdown-inside-more-dropdown.png');

                await page
                    .locator('tui-dropdown [tuiOption]', {hasText: 'Carol Cleveland'})
                    .hover();

                await expect
                    .soft(page)
                    .toHaveScreenshot(
                        'tabs-dropdown-inside-more-dropdown-hover-item.png',
                    );
            });
        });
    });

    describe('API', () => {
        let example!: Locator;

        beforeEach(({page}) => {
            example = new TuiDocumentationPagePO(page).demo;
        });

        [-2, -1, 0, 1, 2, 3, 4, 5, 100, 1000].forEach((index) => {
            test(`clamp active activeItemIndex=${index}`, async ({page}) => {
                await tuiGoto(page, `/navigation/tabs/API?activeItemIndex=${index}`);

                await expect
                    .soft(example)
                    .toHaveScreenshot(`02-tabs-activeItemIndex-${index}.png`);
            });
        });

        test('Single button', async ({page}) => {
            await tuiGoto(
                page,
                `${DemoRoute.Tabs}/API?activeItemIndex=2&sandboxWidth=133`,
            );

            await expect.soft(example).toHaveScreenshot('03-tabs-single-item-01.png');
        });
    });

    describe('RTL', () => {
        test('scrolls the active tab into view', async ({page}) => {
            await tuiGoto(page, DemoRoute.Tabs);

            const example = new TuiDocumentationPagePO(page).getExample('#basic');
            const tabs = example.locator('tui-tabs');

            await example.scrollIntoViewIfNeeded();
            // Narrow the example so the tabs overflow horizontally.
            // On mobile viewports the demo forces `.t-demo {min-inline-size: 100% !important}`,
            // so the width alone would be ignored — override the minimum as well.
            await example.evaluate((element) => {
                element.style.setProperty('width', '220px');
                element.style.setProperty('min-width', '220px', 'important');
            });
            await expect
                .poll(async () =>
                    tabs.evaluate((element) => element.scrollWidth > element.clientWidth),
                )
                .toBe(true);

            await tabs.evaluate((element) => element.setAttribute('dir', 'rtl'));
            await expect(tabs).toHaveCSS('direction', 'rtl');

            // `dispatchEvent` avoids Playwright scrolling the off-screen tab into view itself,
            // the scroll must come from the tabs directive
            await tabs.locator('[tuiTab]').last().dispatchEvent('click');

            await expect
                .poll(async () =>
                    tabs.evaluate((element) => {
                        const tab = element.querySelectorAll(
                            '[tuiTab]',
                        )[2] as HTMLElement;

                        const tabsRect = element.getBoundingClientRect();
                        const tabRect = tab.getBoundingClientRect();

                        return {
                            visible:
                                tabRect.left >= tabsRect.left - 1 &&
                                tabRect.right <= tabsRect.right + 1,
                            scrollLeft: element.scrollLeft,
                        };
                    }),
                )
                .toMatchObject({visible: true});

            // In RTL Chromium `scrollLeft` is negative once scrolled away from the start edge
            await expect
                .poll(async () => tabs.evaluate((element) => element.scrollLeft))
                .toBeLessThan(0);
        });
    });
});
