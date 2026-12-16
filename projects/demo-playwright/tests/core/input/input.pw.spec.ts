import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, type Locator, test} from '@playwright/test';
import {TUI_DROPDOWN_LOCATORS, TUI_TEXTFIELD_LOCATORS} from '@taiga-ui/testing/locators';

import {tuiGetPseudoElement} from '../../../utils/get-pseudo-element';

test.describe('Input', () => {
    test('labeled table input and filler stay aligned in a tall cell', async ({page}) => {
        await tuiGoto(page, `${DemoRoute.Input}/API?filler=HH:MM&tuiTextfieldSize=m`);
        const field = new TuiDocumentationPagePO(page).demo.locator('tui-textfield');
        const input = field.locator('input[tuiInput]');

        await field.evaluate((element) => {
            element.setAttribute('data-appearance', 'table');
            element.style.height = '100px';
        });
        await input.fill('12:3');
        await expect(field.locator('.t-filler')).toHaveValue('12:3M');
        await expect(input).toHaveJSProperty('offsetTop', 0);
        await expect(field.locator('.t-filler')).toHaveJSProperty('offsetTop', 0);
        await expect(field.locator('.t-template')).toHaveJSProperty('offsetTop', 0);
    });

    test.describe('interactivity on hover', () => {
        let example!: Locator;

        test.beforeEach(async ({page}) => {
            await tuiGoto(page, DemoRoute.Input);
            example = new TuiDocumentationPagePO(page).getExample('#states');
        });

        test('disable state', async () => {
            const textfield = example.locator(
                `${TUI_TEXTFIELD_LOCATORS.HOST}:has(input:disabled)`,
            );

            // Special check hover state
            // eslint-disable-next-line playwright/no-force-option
            await textfield.hover({force: true});

            await expect.soft(example).toHaveScreenshot('textfield-disabled-hover.png');
        });

        test('readonly state', async () => {
            const textfield = example.locator(
                `${TUI_TEXTFIELD_LOCATORS.HOST}:has(input:read-only)`,
                {hasText: 'Read-only'},
            );

            await textfield.hover();

            await expect.soft(example).toHaveScreenshot('textfield-readonly-hover.png');
        });

        test('invalid state', async () => {
            const textfield = example.locator(TUI_TEXTFIELD_LOCATORS.HOST, {
                hasText: 'Invalid',
            });

            await textfield.hover();

            await expect.soft(example).toHaveScreenshot('textfield-invalid-hover.png');
        });
    });

    test('open dropdown by click on chevron icon in Input page', async ({page}) => {
        await tuiGoto(page, DemoRoute.Input);
        await page.locator('#dropdown').scrollIntoViewIfNeeded();

        const pseudo = await tuiGetPseudoElement(
            page,
            '#dropdown tui-textfield[tuiChevron]',
        );

        await page.mouse.click(pseudo.clickX, pseudo.clickY);
        await expect.soft(page.locator(TUI_DROPDOWN_LOCATORS.HOST)).toHaveCount(1);
    });

    test('open dropdowns by click on chevron icon in InputChip page', async ({page}) => {
        await tuiGoto(page, DemoRoute.InputChip);
        await page.locator('#mobile').scrollIntoViewIfNeeded();

        for (const i of [1, 2, 3]) {
            const pseudo = await tuiGetPseudoElement(
                page,
                `#mobile [data-orientation]:nth-child(${i}) [tuiChevron]`,
            );

            await page.mouse.click(pseudo.clickX, pseudo.clickY);
            await expect.soft(page.locator(TUI_DROPDOWN_LOCATORS.HOST)).toHaveCount(1);
        }
    });
});
