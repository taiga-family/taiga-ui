import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, test} from '@playwright/test';
import {type TuiHintOptions} from '@taiga-ui/core';
import {TUI_HINT_LOCATORS} from '@taiga-ui/testing/locators';

import {TUI_PLAYWRIGHT_MOBILE} from '../../../playwright.options';

test.describe('TuiHint', () => {
    test('TuiHint works', async ({page}) => {
        await tuiGoto(page, DemoRoute.Hint);
        const example = new TuiDocumentationPagePO(page).getExample('#basic');

        await example.locator('[tuiAvatar]').hover();

        await expect.soft(example).toHaveScreenshot('01-hint.png');
    });

    test.describe('Manual hint works', () => {
        const directions: Array<TuiHintOptions['direction']> = [
            'bottom-start',
            'bottom-end',
            'bottom',
            'start-bottom',
            'start-top',
            'start',
            'end-bottom',
            'end-top',
            'end',
            'top-start',
            'top-end',
            'top',
            ['bottom', 'start'],
        ];

        directions.forEach((direction, directionIndex) => {
            [256, 1280].forEach((width) => {
                test(`tuiHintDirection is ${direction}, viewport width is ${width}px`, async ({
                    page,
                }) => {
                    await page.setViewportSize({width, height: 300});
                    await tuiGoto(
                        page,
                        `${DemoRoute.HintManual}/API?tuiHintManual=true&tuiHintDirection$=${directionIndex}`,
                    );
                    await new TuiDocumentationPagePO(page).prepareBeforeScreenshot();

                    await expect
                        .soft(page)
                        .toHaveScreenshot(
                            `02-hint-manual-direction-${directionIndex}-${direction}-and-width-${width}.png`,
                        );
                });
            });
        });
    });

    ['true', 'false'].forEach((mode) => {
        test(`${mode} mode hint without delay`, async ({page}) => {
            await page.setViewportSize({width: 750, height: 200});
            await tuiGoto(
                page,
                `${DemoRoute.Hint}/API?tuiHintShowDelay=0&darkMode=${mode}`,
            );
            const example = new TuiDocumentationPagePO(page);

            await example.prepareBeforeScreenshot();
            await example.demo.locator('span').hover();
            await page.waitForTimeout(0);

            await expect
                .soft(page)
                .toHaveScreenshot(`03-hint-mode-${mode}-tuiHintShowDelay-0.png`);
        });

        test(`${mode} mode hint with delay`, async ({page}) => {
            await page.setViewportSize({width: 750, height: 200});
            await tuiGoto(
                page,
                `${DemoRoute.Hint}/API?tuiHintShowDelay=1000&darkMode=${mode}`,
                {date: null},
            );
            const example = new TuiDocumentationPagePO(page);

            await example.prepareBeforeScreenshot();

            await page.clock.install({time: new Date(2020, 8, 25)});
            await page.clock.pauseAt(new Date(2020, 8, 25, 0, 0, 1));
            await example.demo.locator('span').hover();
            await page.clock.runFor(0);

            await expect
                .soft(page)
                .toHaveScreenshot(
                    `03-hint-mode-${mode}-tuiHintShowDelay-1000-wait-0.png`,
                );

            await page.clock.runFor(600);

            await expect
                .soft(page)
                .toHaveScreenshot(
                    `03-hint-mode-${mode}-tuiHintShowDelay-1000-wait-after-600.png`,
                );

            await page.clock.runFor(1500);

            await expect
                .soft(page)
                .toHaveScreenshot(
                    `03-hint-mode-${mode}-tuiHintShowDelay-1000-wait-more-1000.png`,
                );
        });
    });

    test('Tooltip horizontal direction', async ({page}) => {
        await tuiGoto(page, DemoRoute.Tooltip);
        const example = new TuiDocumentationPagePO(page).getExample('#basic');

        await example.locator('[tuiTooltip]').nth(0).hover();

        await expect.soft(example).toHaveScreenshot('04-tooltip-left.png');
    });

    test('Tooltip vertical direction', async ({page}) => {
        await tuiGoto(page, DemoRoute.Tooltip);
        const example = new TuiDocumentationPagePO(page).getExample(
            '#repeating-template',
        );

        await example.locator('[tuiTooltip]').nth(0).hover();
        await page.waitForTimeout(300);

        await expect.soft(example).toHaveScreenshot('05-tooltip-bottom.png');
    });

    test('Hint direction with priority -> bottom, left', async ({page}) => {
        await page.setViewportSize({width: 1280, height: 300});
        await tuiGoto(
            page,
            `${DemoRoute.HintManual}/API?tuiHintManual=true&tuiHintDirection$=12`,
        );

        await new TuiDocumentationPagePO(page).prepareBeforeScreenshot();

        await expect.soft(page).toHaveScreenshot('06-hint-direction-bottom.png');

        await page.setViewportSize({width: 1280, height: 150});

        await expect.soft(page).toHaveScreenshot('06-hint-direction-left.png');
    });

    test('TuiHint customizing works', async ({page}) => {
        await tuiGoto(page, DemoRoute.Hint);
        const example = new TuiDocumentationPagePO(page).getExample('#customizing');

        await example.locator('[tuiAvatar]').hover();
        await page.waitForTimeout(300);

        await expect.soft(example).toHaveScreenshot('07-hint.png');
    });

    test.describe('Mobile', () => {
        test.use(TUI_PLAYWRIGHT_MOBILE);

        test('Increment inside hint', async ({page}) => {
            const example = new TuiDocumentationPagePO(page).getExample('#basic');

            await page.addInitScript(() =>
                globalThis.localStorage.setItem('tuiPlatform', 'ios'),
            );

            await tuiGoto(page, DemoRoute.Hint);
            await example.scrollIntoViewIfNeeded();
            await example.locator('[tuiAvatar]').click();

            const button = page.locator(TUI_HINT_LOCATORS.HOST).locator('button');

            await button.click();
            await button.click();
            await button.click();
            await page.locator(TUI_HINT_LOCATORS.HOST).click();
            await expect.soft(page).toHaveScreenshot('09-hint-on-mobile.png');

            await example.click();
            await expect(page.locator('tui-hint')).not.toBeAttached();
            await expect.soft(page).toHaveScreenshot('10-hint-on-mobile.png');
        });

        test('Hides on scroll start (pointerdown is not followed by click)', async ({
            page,
        }) => {
            await tuiGoto(page, DemoRoute.Hint);

            const example = new TuiDocumentationPagePO(page).getExample('#basic');
            const hint = page.locator('tui-hint');

            await example.scrollIntoViewIfNeeded();
            await example.locator('[tuiAvatar]').click();
            await expect(hint).toBeAttached();

            await page.locator('body').dispatchEvent('pointerdown');

            await expect(hint).not.toBeAttached();
        });

        test('Shows again after being hidden without hover out', async ({page}) => {
            await tuiGoto(page, DemoRoute.Hint);

            const example = new TuiDocumentationPagePO(page).getExample('#basic');
            const avatar = example.locator('[tuiAvatar]');
            const hint = page.locator('tui-hint');

            await example.scrollIntoViewIfNeeded();
            await avatar.click();
            await expect(hint).toBeAttached();

            await page.locator('body').dispatchEvent('pointerdown');
            await expect(hint).not.toBeAttached();

            await avatar.click();
            await expect(hint).toBeAttached();
        });

        test('Tooltip opens on tap and hides on tap outside', async ({page}) => {
            await tuiGoto(page, DemoRoute.Tooltip);

            const example = new TuiDocumentationPagePO(page).getExample('#basic');
            const tooltip = example.locator('[tuiTooltip]').first();
            const hint = page.locator('tui-hint');

            await example.scrollIntoViewIfNeeded();
            await tooltip.click();
            await expect(hint).toBeAttached();

            await page.locator('body').dispatchEvent('pointerdown');
            await expect(hint).not.toBeAttached();

            await tooltip.click();
            await expect(hint).toBeAttached();
        });
    });

    test('disappears when host disappears', async ({page}) => {
        await tuiGoto(page, DemoRoute.HintManual);

        const example = new TuiDocumentationPagePO(page).getExample('#basic');

        await example.locator('button').click();
        await expect(page.locator(TUI_HINT_LOCATORS.HOST)).toBeAttached();
        await page.locator('#basic tui-segmented button').last().click();
        await expect(page.locator(TUI_HINT_LOCATORS.HOST)).not.toBeAttached();
    });

    test('works with a zero-sized host', async ({page}) => {
        await tuiGoto(page, DemoRoute.Pulse);

        await page.getByRole('button', {name: 'Start tutorial'}).click();
        await expect(page.locator('tui-hint')).toBeVisible();

        await page.getByRole('button', {name: 'Next'}).click();
        await expect(
            page.locator('tui-hint').getByRole('heading', {
                name: 'You can have images! Or any content really',
            }),
        ).toBeVisible();
    });

    test('Copy hint keeps wide actions in one row', async ({page}) => {
        await page.setViewportSize({width: 1280, height: 900});
        await tuiGoto(page, DemoRoute.Copy);
        await page
            .locator('span[tuiHintAppearance="floating"]')
            .filter({hasText: 'Roman Sedov'})
            .hover();

        const hint = page.locator(TUI_HINT_LOCATORS.HOST);
        const buttons = hint.locator('[tuiButtonCopy]');

        await expect(buttons).toHaveCount(2);
        await buttons.evaluateAll((elements) => {
            elements.forEach((element) => {
                element.style.minInlineSize = '12rem';
            });
        });

        await expect
            .poll(async () =>
                hint.evaluate((element) => {
                    const [first, second] = Array.from(
                        element.querySelectorAll('[tuiButtonCopy]'),
                        (button) => button.getBoundingClientRect(),
                    );

                    const bounds = element.getBoundingClientRect();

                    return (
                        !!first &&
                        !!second &&
                        Math.abs(first.top - second.top) < 1 &&
                        first.left >= bounds.left &&
                        second.right <= bounds.right
                    );
                }),
            )
            .toBe(true);
    });

    test('Hint does not clip the floated icon button', async ({page}) => {
        await tuiGoto(page, DemoRoute.Pulse);
        await page.getByRole('button', {name: 'Start tutorial'}).click();

        const hint = page.locator(TUI_HINT_LOCATORS.HOST);
        const button = hint.locator('[tuiIconButton]');

        await expect(button).toBeVisible();
        await expect
            .poll(async () =>
                button.evaluate((element) => {
                    const {right, top, height} = element.getBoundingClientRect();

                    const target = element.ownerDocument.elementFromPoint(
                        right - 1,
                        top + height / 2,
                    );

                    return element.contains(target);
                }),
            )
            .toBe(true);
    });

    test('Hint aligned to host with root html zoom', async ({page}) => {
        await page.setViewportSize({width: 700, height: 900});

        await tuiGoto(page, `${DemoRoute.Hint}/API`);
        const example = new TuiDocumentationPagePO(page).demo;
        const host = example.getByText('Hover me');

        await page.locator('html').evaluate((element) => {
            element.style.zoom = '1.5';
        });

        await host.hover();
        await expect(page.locator(TUI_HINT_LOCATORS.HOST)).toBeVisible();
        await page.waitForTimeout(300);

        const hostBox = (await host.boundingBox())!;
        const hintBox = (await page.locator(TUI_HINT_LOCATORS.HOST).boundingBox())!;
        const gapX = Math.max(
            hintBox.x - (hostBox.x + hostBox.width),
            hostBox.x - (hintBox.x + hintBox.width),
        );

        const gapY = Math.max(
            hintBox.y - (hostBox.y + hostBox.height),
            hostBox.y - (hintBox.y + hintBox.height),
        );

        // hint is placed next to the host on one axis and overlaps it on the other
        expect(Math.max(gapX, gapY)).toBeGreaterThanOrEqual(0);
        expect(Math.max(gapX, gapY)).toBeLessThan(30);
        expect(Math.min(gapX, gapY)).toBeLessThan(0);

        await new TuiDocumentationPagePO(page).hideScrollbars();
        await new TuiDocumentationPagePO(page).hideDocumentation();
        await expect(page).toHaveScreenshot('11-hint-zoomed.png');
    });
});
