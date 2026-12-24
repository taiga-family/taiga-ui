import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, test} from '@playwright/test';
import {TUI_INPUT_LOCATORS} from '@taiga-ui/testing/locators';

test.describe('FluidTypography', () => {
    test('textfield scaling preserves the fitted font size', async ({page}) => {
        await tuiGoto(page, DemoRoute.FluidTypography);

        const example = new TuiDocumentationPagePO(page).getExample('#textfield');
        const field = example.locator('tui-textfield');
        const input = field.locator('input[tuiFluidTypography]');

        await field.evaluate((element) => element.style.setProperty('width', '240px'));

        const renderedSize = async (): Promise<number> =>
            input.evaluate((element) => {
                const {fontSize, scale} = getComputedStyle(element);

                return Number.parseFloat(fontSize) * Number(scale);
            });

        await input.fill('123');
        await expect.poll(renderedSize).toBeCloseTo(20);
        await input.fill('123456789012345678901234');

        const fitted = await renderedSize();

        expect(fitted).toBeLessThan(16);

        // Exercise the production iOS rules without duplicating the scale calculation.
        await page.evaluate(() => {
            for (const style of Array.from(document.querySelectorAll('style'))) {
                for (const rule of Array.from(style.sheet?.cssRules ?? [])) {
                    if (
                        rule instanceof CSSSupportsRule &&
                        rule.cssText.includes('--t-input-scale')
                    ) {
                        for (const child of Array.from(rule.cssRules)) {
                            style.sheet?.insertRule(
                                child.cssText,
                                style.sheet.cssRules.length,
                            );
                        }
                    }
                }
            }
        });

        await expect(input).toHaveCSS('font-size', '16px');
        await expect.poll(renderedSize).toBeCloseTo(fitted);
        await input.fill('123');
        await expect(input).toHaveCSS('scale', '1');
        await expect.poll(renderedSize).toBeCloseTo(20);
    });

    test('Textfield with long value shrinks font size', async ({page}) => {
        await tuiGoto(page, DemoRoute.FluidTypography);

        const example = new TuiDocumentationPagePO(page).getExample('#textfield');
        const input = example
            .locator(TUI_INPUT_LOCATORS.HOST)
            .locator(TUI_INPUT_LOCATORS.INPUT);

        await example.scrollIntoViewIfNeeded();
        await input.fill('1234567891011121314151617181920212223');
        await input.blur();

        await expect
            .soft(example)
            .toHaveScreenshot('fluid-typography-textfield-long-value.png');
    });
});
