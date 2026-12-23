import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO} from '@demo-playwright/utils';
import {expect, type Locator, test} from '@playwright/test';
import {
    TUI_DATA_LIST_LOCATORS,
    TUI_DROPDOWN_MOBILE_LOCATORS,
    TUI_SELECT_LOCATORS,
    TUI_SHEET_DIALOG_LOCATORS,
    TUI_TEXTFIELD_LOCATORS,
} from '@taiga-ui/testing/locators';

import {TUI_PLAYWRIGHT_MOBILE} from '../../../playwright.options';

const {describe} = test;

describe('DropdownMobile for textfields', () => {
    test.use(TUI_PLAYWRIGHT_MOBILE);

    test('with select', async ({page}) => {
        await page.goto(DemoRoute.Dropdown);

        const documentation = new TuiDocumentationPagePO(page);
        const example = documentation.getExample('#mobile');

        await example.locator(TUI_SELECT_LOCATORS.INPUT).click();
        await page
            .locator(TUI_SHEET_DIALOG_LOCATORS.HOST)
            .locator(TUI_DATA_LIST_LOCATORS.OPTION)
            .first()
            .hover();

        await documentation.hideContent();
        await expect.soft(page).toHaveScreenshot('dropdown-mobile-with-select.png');
    });

    test('with legacy multi-select', async ({page}) => {
        await page.goto(DemoRoute.Dropdown);

        const documentation = new TuiDocumentationPagePO(page);
        const example = documentation.getExample('#mobile');

        await example.locator(`${TUI_TEXTFIELD_LOCATORS.HOST}[multi]`).click();
        await page
            .locator(TUI_DROPDOWN_MOBILE_LOCATORS.HOST)
            .locator(TUI_DATA_LIST_LOCATORS.OPTION)
            .first()
            .click();

        await expect
            .soft(page)
            .toHaveScreenshot('dropdown-mobile-with-legacy-multi-select.png');
    });

    test('with floating container and bottom safe area', async ({page, browserName}) => {
        test.skip(browserName !== 'chromium', 'Safe area is emulated through CDP');

        const cdp = await page.context().newCDPSession(page);

        await cdp.send('Emulation.setSafeAreaInsetsOverride', {
            insets: {top: 0, bottom: 34, left: 0, right: 0},
        });
        await page.goto(DemoRoute.Dropdown);

        const example = new TuiDocumentationPagePO(page).getExample('#mobile');

        await example.locator(`${TUI_TEXTFIELD_LOCATORS.HOST}[multi]`).click();
        await page
            .locator(TUI_DROPDOWN_MOBILE_LOCATORS.HOST)
            .locator(TUI_DATA_LIST_LOCATORS.OPTION)
            .first()
            .click();

        await expect
            .soft(page)
            .toHaveScreenshot('dropdown-mobile-with-floating-container-safe-area.png');
    });

    test('keeps options out of side safe areas', async ({page, browserName}) => {
        test.skip(browserName !== 'chromium', 'Safe area is emulated through CDP');

        const devices = [
            {viewport: {width: 466, height: 678}, insets: {right: 84}},
            {viewport: {width: 678, height: 466}, insets: {left: 84}},
            {viewport: {width: 951, height: 669}, insets: {right: 84}},
            {viewport: {width: 874, height: 402}, insets: {left: 62, right: 62}},
        ] as const;

        const cdp = await page.context().newCDPSession(page);
        const option = page
            .locator(TUI_DROPDOWN_MOBILE_LOCATORS.HOST)
            .locator(TUI_DATA_LIST_LOCATORS.OPTION)
            .first();

        await page.goto(DemoRoute.ComboBox);
        await new TuiDocumentationPagePO(page)
            .getExample('#with--dropdown-mobile')
            .getByRole('combobox')
            .click();

        for (const {viewport, insets} of devices) {
            await page.setViewportSize(viewport);
            await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets: {}});

            const gaps = await getSafeAreaGaps(option, {});

            await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets});
            await expect
                .poll(async () => getSafeAreaGaps(option, insets), {
                    message: JSON.stringify({viewport, insets}),
                })
                .toEqual(gaps);
        }
    });

    test('with multi-select (full screen mode)', async ({page}) => {
        await page.goto(DemoRoute.InputChip);

        const example = new TuiDocumentationPagePO(page).getExample('#mobile');

        await example
            .locator(`${TUI_TEXTFIELD_LOCATORS.HOST}[tuiDropdownMobile]`)
            .click();
        await page
            .locator(TUI_DROPDOWN_MOBILE_LOCATORS.HOST)
            .locator(TUI_DATA_LIST_LOCATORS.OPTION)
            .first()
            .click();

        await expect
            .soft(page)
            .toHaveScreenshot('dropdown-mobile-with-multi-select-fullscreen.png');
    });

    test('keeps options visible when keyboard is reported as bottom safe area', async ({
        page,
        browserName,
    }) => {
        test.skip(browserName !== 'chromium', 'Safe area is emulated through CDP');

        // SwiftUI WebView counts the keyboard in the bottom safe area
        const keyboard = 372;
        const cdp = await page.context().newCDPSession(page);

        await page.addInitScript((keyboardHeight) => {
            Object.defineProperty(globalThis, 'visualViewport', {
                value: Object.defineProperties(new EventTarget(), {
                    offsetLeft: {value: 0},
                    offsetTop: {value: 0},
                    scale: {value: 1},
                    width: {get: () => globalThis.innerWidth},
                    height: {get: () => globalThis.innerHeight - keyboardHeight},
                    pageLeft: {get: () => globalThis.scrollX},
                    pageTop: {get: () => globalThis.scrollY},
                }),
            });
        }, keyboard);
        await cdp.send('Emulation.setSafeAreaInsetsOverride', {
            insets: {top: 0, bottom: keyboard, left: 0, right: 0},
        });
        await page.setViewportSize({width: 466, height: 678});
        await page.goto(DemoRoute.InputChip);

        await new TuiDocumentationPagePO(page)
            .getExample('#mobile')
            .locator(`${TUI_TEXTFIELD_LOCATORS.HOST}[tuiDropdownMobile]`)
            .click();

        await expect(
            page
                .locator(TUI_DROPDOWN_MOBILE_LOCATORS.HOST)
                .locator(TUI_DATA_LIST_LOCATORS.OPTION)
                .first(),
        ).toBeInViewport({ratio: 1});
    });

    test('with multi-select (sheet mode)', async ({page}) => {
        await page.goto(DemoRoute.InputChip);

        const documentation = new TuiDocumentationPagePO(page);
        const example = documentation.getExample('#mobile');

        await example.locator(`${TUI_TEXTFIELD_LOCATORS.HOST}[tuiDropdownSheet]`).click();
        await page
            .locator(TUI_SHEET_DIALOG_LOCATORS.HOST)
            .locator(TUI_DATA_LIST_LOCATORS.OPTION)
            .last()
            .click();

        await documentation.hideContent();
        await expect
            .soft(page)
            .toHaveScreenshot('dropdown-mobile-with-multi-select-sheet.png');
    });
});

async function getSafeAreaGaps(
    element: Locator,
    {left = 0, right = 0}: {left?: number; right?: number},
): Promise<number[]> {
    return element.evaluate(
        (node, safeArea) => {
            const rect = node.getBoundingClientRect();

            return [
                Math.round(rect.left - safeArea.left),
                Math.round(innerWidth - safeArea.right - rect.right),
            ];
        },
        {left, right},
    );
}
