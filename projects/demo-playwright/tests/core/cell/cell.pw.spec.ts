import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, test} from '@playwright/test';

import {TUI_PLAYWRIGHT_MOBILE} from '../../../playwright.options';

const {describe} = test;

const sizes = ['l', 'm', 's'] as const;
const heights = ['normal', 'compact'] as const;

describe('Cell', () => {
    describe('Desktop', () => {
        for (const size of sizes) {
            for (const height of heights) {
                test(`[tuiCell]="${size}" [tuiCellHeight]="${height}"`, async ({
                    page,
                }) => {
                    await tuiGoto(
                        page,
                        `${DemoRoute.Cell}/API?tuiCell=${size}&tuiCellHeight=${height}`,
                    );

                    const documentationPage = new TuiDocumentationPagePO(page);

                    await expect
                        .soft(documentationPage.demo.locator('[tuiCell]'))
                        .toHaveAttribute('data-size', size);
                    await expect
                        .soft(documentationPage.demo.locator('[tuiCell]'))
                        .toHaveAttribute('data-height', height);

                    await documentationPage.prepareBeforeScreenshot();
                    await expect
                        .soft(documentationPage.demo)
                        .toHaveScreenshot(`desktop-${size}-${height}.png`);
                });
            }
        }
    });

    describe('Mobile', () => {
        test.use(TUI_PLAYWRIGHT_MOBILE);

        for (const height of heights) {
            test(`[tuiCellHeight]="${height}"`, async ({page}) => {
                await page.addInitScript(() =>
                    globalThis.localStorage.setItem('tuiPlatform', 'android'),
                );

                await tuiGoto(
                    page,
                    `${DemoRoute.Cell}/API?tuiCell=m&tuiCellHeight=${height}`,
                );

                const documentationPage = new TuiDocumentationPagePO(page);

                await expect
                    .soft(documentationPage.demo.locator('[tuiCell]'))
                    .toHaveAttribute('data-height', height);

                await documentationPage.prepareBeforeScreenshot();
                await expect
                    .soft(documentationPage.demo)
                    .toHaveScreenshot(`mobile-${height}.png`);
            });
        }
    });
});