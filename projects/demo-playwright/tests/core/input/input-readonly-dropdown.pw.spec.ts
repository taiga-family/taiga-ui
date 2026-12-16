import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, type Locator, test} from '@playwright/test';
import {TUI_DROPDOWN_LOCATORS, TUI_TEXTFIELD_LOCATORS} from '@taiga-ui/testing/locators';

const {beforeEach, describe} = test;

describe('Textfield[readonly=true/false] + dropdown', () => {
    test.describe('click on textfield', () => {
        let documentation: TuiDocumentationPagePO;
        let example!: Locator;
        let input!: Locator;
        let dropdown!: Locator;

        beforeEach(({page}) => {
            documentation = new TuiDocumentationPagePO(page);
            example = documentation.demo;
            input = example.locator(TUI_TEXTFIELD_LOCATORS.HOST).locator('input');
            dropdown = page.locator(TUI_DROPDOWN_LOCATORS.HOST);
        });

        [
            DemoRoute.ComboBox,
            DemoRoute.Select,
            DemoRoute.InputDate,
            DemoRoute.InputDateRange,
            DemoRoute.InputDateTime,
            DemoRoute.InputMonth,
        ].forEach((path) => {
            describe('opens dropdown for readonly=false', () => {
                test(path, async ({page}) => {
                    await tuiGoto(page, `${path}/API?readonly=false`);
                    await expect(documentation.getRow('[readonly]')).toBeAttached();
                    await input.click();

                    await expect(dropdown).toBeAttached();
                });
            });

            describe('does not open dropdown for readonly=true', () => {
                test(path, async ({page}) => {
                    await tuiGoto(page, `${path}/API?readonly=true`);
                    await expect(documentation.getRow('[readonly]')).toBeAttached();
                    await input.click();

                    await expect(dropdown).not.toBeAttached();
                });
            });
        });
    });
});
