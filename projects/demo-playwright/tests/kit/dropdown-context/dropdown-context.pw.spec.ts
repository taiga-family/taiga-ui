import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, test} from '@playwright/test';
import {TUI_DATA_LIST_LOCATORS, TUI_DROPDOWN_LOCATORS} from '@taiga-ui/testing/locators';

test.describe('DropdownContext', () => {
    test.beforeEach(async ({page}) => tuiGoto(page, DemoRoute.DropdownContext));

    test('opens dropdown on right click', async ({page}) => {
        const api = new TuiDocumentationPagePO(page);
        const example = api.getExample('#context-menu');
        const tr = example.locator('tr');

        await example.scrollIntoViewIfNeeded();
        await tr.last().click({button: 'right', position: {x: 1, y: 1}});
        await api.waitStableState();

        await expect.soft(example).toHaveScreenshot('01-dropdown-context.png');
    });

    test('closes previous dropdown after new one is opened', async ({page}) => {
        const api = new TuiDocumentationPagePO(page);
        const example = api.getExample('#context-menu');
        const tr = example.locator('tr');

        await example.scrollIntoViewIfNeeded();
        await tr.nth(1).click({button: 'right', position: {x: 1, y: 1}});
        await api.waitStableState();

        await expect.soft(example).toHaveScreenshot('02-dropdown-context.png');

        await tr
            .nth(2)
            .locator('td')
            .nth(1)
            .click({button: 'right', position: {x: 1, y: 1}});
        await api.waitStableState();

        await expect.soft(example).toHaveScreenshot('03-dropdown-context.png');
    });

    test('does not close dropdown when nested dropdown is clicked', async ({page}) => {
        const api = new TuiDocumentationPagePO(page);
        const example = api.getExample('#context-menu');
        const tr = example.locator('tr');

        await example.scrollIntoViewIfNeeded();
        await tr.nth(1).click({button: 'right', position: {x: 1, y: 1}});
        await api.waitStableState();
        await page.locator(TUI_DATA_LIST_LOCATORS.OPTION).last().click();
        await api.waitStableState();

        await expect.soft(example).toHaveScreenshot('04-dropdown-context.png');

        await page.locator(TUI_DATA_LIST_LOCATORS.OPTION).last().click();
        await api.waitStableState();

        await expect.soft(example).toHaveScreenshot('05-dropdown-context.png');
    });

    test('closes dropdown when clicking on host element', async ({page}) => {
        const api = new TuiDocumentationPagePO(page);
        const example = api.getExample('#context-menu');
        const tr = example.locator('tr');

        await example.scrollIntoViewIfNeeded();
        await tr.nth(1).click({button: 'right', position: {x: 1, y: 1}});
        await expect(page.locator(TUI_DROPDOWN_LOCATORS.HOST)).toBeAttached();
        await api.waitStableState();

        await expect.soft(example).toHaveScreenshot('06-dropdown-context.png');

        await tr.nth(1).click({position: {x: 1, y: 1}});
        await expect(page.locator(TUI_DROPDOWN_LOCATORS.HOST)).toBeHidden();
        await api.waitStableState();

        await expect.soft(example).toHaveScreenshot('07-dropdown-context.png');
    });
});
