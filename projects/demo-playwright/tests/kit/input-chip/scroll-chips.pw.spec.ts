import {DemoRoute} from '@demo/routes';
import {TuiDocumentationApiPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, test} from '@playwright/test';
import {
    TUI_INPUT_CHIP_LOCATORS,
    TUI_TEXTFIELD_LOCATORS,
} from '@taiga-ui/testing/locators';

test.describe('InputChip', () => {
    test('scrolls to the newest chip in LTR inside RTL', async ({page}) => {
        await tuiGoto(page, `${DemoRoute.InputChip}/API?rows=1&sandboxWidth=190`);
        const {demo} = new TuiDocumentationApiPagePO(page);
        const field = demo.locator(TUI_TEXTFIELD_LOCATORS.HOST).first();
        const input = field.locator(TUI_INPUT_CHIP_LOCATORS.INPUT);

        await demo.evaluate((el) => {
            el.parentElement?.setAttribute('dir', 'rtl');
            el.setAttribute('dir', 'ltr');
        });
        await input.fill('First long chip,Second long chip,Last');

        const chips = field.locator(TUI_INPUT_CHIP_LOCATORS.CHIPS);

        await expect(chips).toHaveCount(3);
        await expect(chips.last()).toBeInViewport({ratio: 0.99});
        await expect(chips.first()).not.toBeInViewport();
    });

    test('scroll to second chip in narrow container', async ({page}) => {
        await tuiGoto(page, `${DemoRoute.InputChip}/API?rows=1&sandboxWidth=190`);

        const api = new TuiDocumentationApiPagePO(page);
        const input = api.demo.locator(TUI_INPUT_CHIP_LOCATORS.INPUT).first();

        await input.focus();
        await input.fill('VeryLongFirstWord');
        await page.keyboard.press('Enter');
        await input.fill('AnotherLongSecondWord');
        await page.keyboard.press('Enter');
        await input.fill('ThirdLongWord');
        await page.keyboard.press('Enter');
        await api.waitStableState();

        const textfield = api.demo.locator(TUI_TEXTFIELD_LOCATORS.HOST).first();

        await page.waitForTimeout(200);

        await textfield.evaluate((el) => {
            el.scrollLeft = 50;
        });

        await expect(textfield).toHaveScreenshot('input-chip-scrolled.png');
    });
});
