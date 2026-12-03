import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, test} from '@playwright/test';
import {TUI_DATA_LIST_LOCATORS, TUI_DROPDOWN_LOCATORS} from '@taiga-ui/testing/locators';

test.describe('DropdownSelection', () => {
    test.use({viewport: {width: 400, height: 400}});

    test.beforeEach(async ({page}) => tuiGoto(page, DemoRoute.DropdownSelection));

    test('current range must be a text node only', async ({page}) => {
        const api = new TuiDocumentationPagePO(page);
        const example = api.getExample('#textarea');

        await example.scrollIntoViewIfNeeded();
        await api.waitStableState();
        await page.waitForTimeout(500); // flaky in Safari
        await api.hideScrollbars();

        await example.locator('textarea').focus();
        await page.keyboard.press('Control+ArrowLeft');

        await expect.soft(page).toHaveScreenshot('01-dropdown-selection.png');

        await page.keyboard.press('ArrowRight');
        await page.keyboard.press('ArrowRight');
        await page.keyboard.press('ArrowRight');
        await page.keyboard.press('ArrowRight');
        await page.keyboard.press('ArrowRight');
        await api.waitStableState();

        await expect.soft(page).toHaveScreenshot('02-dropdown-selection.png');

        await example.locator('textarea').clear();
        await example.locator('textarea').fill('@');
        await api.waitStableState();

        await expect.soft(page).toHaveScreenshot('03-dropdown-selection.png');

        await page.locator(TUI_DATA_LIST_LOCATORS.OPTION).first().click();
        await api.waitStableState();
        await page.waitForTimeout(300); // flaky in Safari

        await expect.soft(page).toHaveScreenshot('04-dropdown-selection.png');
    });

    test('dropdown after new line char must be opened', async ({page}) => {
        const api = new TuiDocumentationPagePO(page);
        const example = api.getExample('#textarea');

        await example.scrollIntoViewIfNeeded();
        await api.waitStableState();

        await page.waitForTimeout(500); // flaky in Safari

        await example.locator('textarea').focus();

        await example.locator('textarea').fill('\n');
        await example.locator('textarea').fill('@');

        await expect(page.locator(TUI_DROPDOWN_LOCATORS.HOST)).toBeVisible();
    });

    test('dropdown in scrollable textarea must be properly positioned', async ({
        page,
    }) => {
        const api = new TuiDocumentationPagePO(page);
        const example = api.getExample('#textarea');
        const content = 'hi\nhi\nhi\nhi\nhi\nhi\nhi\nhi\nhi\nhi\nhi\nhi\nhi\nhi\n @';

        await example.scrollIntoViewIfNeeded();
        await api.waitStableState();

        await example.locator('textarea').focus();
        await example.locator('textarea').clear();
        await example.locator('textarea').fill(content);
        await expect(page.locator(TUI_DROPDOWN_LOCATORS.HOST)).toBeVisible();
        await expect.soft(page).toHaveScreenshot('05-dropdown-selection.png');
    });

    test('keyArrowDown / keyArrowUp must be handled correctly', async ({page}) => {
        const api = new TuiDocumentationPagePO(page);
        const example = api.getExample('#textarea');

        await example.scrollIntoViewIfNeeded();
        await api.waitStableState();

        await page.waitForTimeout(500); // flaky in Safari

        await example.locator('textarea').focus();

        await example.locator('textarea').fill('\n\n\n ');

        await page.keyboard.press('ArrowUp');
        await page.keyboard.press('ArrowUp');
        await page.keyboard.press('ArrowUp');
        await page.keyboard.press('@');

        await expect(page.locator(TUI_DROPDOWN_LOCATORS.HOST)).toBeVisible();
        await expect.soft(page).toHaveScreenshot('06-dropdown-selection-keydown.png');
    });

    test('only one dropdown is shown after re-clicking selected text in another example', async ({
        page,
    }) => {
        const docPage = new TuiDocumentationPagePO(page);
        const textareaExample = docPage.getExample('#textarea');
        const textarea = textareaExample.locator('textarea');
        const sampleText = docPage.getExample('#sample').locator('p');
        const dropdowns = page.locator(TUI_DROPDOWN_LOCATORS.HOST);

        await textarea.click();
        await textarea.evaluate((el: HTMLTextAreaElement) => {
            const caret = el.value.indexOf('@') + 1;

            el.setSelectionRange(caret, caret);
        });

        await expect(dropdowns).toHaveCount(1);

        await textareaExample.click({position: {x: 1, y: 1}});

        await expect(dropdowns).toHaveCount(0);

        const {x, y, width, height} = (await sampleText.boundingBox())!;

        await page.mouse.move(x + 2, y + height / 2);
        await page.mouse.down();
        await page.mouse.move(x + width / 2, y + height / 2, {steps: 10});
        await page.mouse.up();

        await expect(dropdowns).toHaveCount(1);
        await expect(dropdowns).toContainText('Dropdown text');

        await page.waitForTimeout(100);
        await page.mouse.click(x + width / 4, y + height / 2);

        await expect(dropdowns).toHaveCount(1);
    });

    test('textarea with many line breaks and scroll', async ({page}) => {
        const api = new TuiDocumentationPagePO(page);
        const example = api.getExample('#textarea');
        const textarea = example.locator('textarea');

        await example.scrollIntoViewIfNeeded();
        await textarea.focus();
        await textarea.clear();

        for (let i = 0; i < 20; i++) {
            await page.keyboard.press('Enter');
        }

        await page.keyboard.type('@');
        await page.waitForTimeout(200);
        await api.waitStableState();

        await expect
            .soft(page)
            .toHaveScreenshot('07-dropdown-selection-scrolled-bottom.png');

        await textarea.evaluate((el) => {
            el.scrollTop = 220;
        });

        await page.waitForTimeout(200);
        await api.waitStableState();

        await expect
            .soft(page)
            .toHaveScreenshot('08-dropdown-selection-scrolled-top.png');
    });
});
