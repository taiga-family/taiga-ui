import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, type Locator, test} from '@playwright/test';

async function expectSameLayout(field: Locator): Promise<void> {
    const baseline = await field.screenshot({animations: 'disabled'});

    for (const sizing of ['border-box', 'content-box', 'inherit']) {
        const actual = await field.screenshot({
            animations: 'disabled',
            style: `html { box-sizing: border-box; }
                *, *::before, *::after { box-sizing: ${sizing}; }`,
        });

        expect(actual.equals(baseline), `Layout changed with box-sizing: ${sizing}`).toBe(
            true,
        );
    }
}

test.describe('Textfield box-sizing resets', () => {
    test('table controls in a growing row', async ({page}) => {
        await tuiGoto(page, DemoRoute.Table);
        const example = new TuiDocumentationPagePO(page).getExample('#controls');

        await example.getByPlaceholder('Textarea').fill('One\nTwo\nThree');
        await example.getByPlaceholder('Default table style').fill('Editable');
        await expect(example.getByPlaceholder('Default textfield style')).toHaveValue(
            'Editable',
        );
        await expectSameLayout(example.locator('table'));
    });

    test('avatar in a custom template', async ({page}) => {
        await tuiGoto(page, DemoRoute.Cell);
        const example = new TuiDocumentationPagePO(page).getExample('#combinations');
        const field = example.locator('tui-textfield');

        await expect(field.locator('[tuiAvatar]')).toBeVisible();
        await expectSameLayout(field);
    });

    test('wrapping in a large textarea', async ({page}) => {
        await tuiGoto(page, `${DemoRoute.Textarea}/API?tuiTextfieldSize=l`);
        const {demo} = new TuiDocumentationPagePO(page);
        const textarea = demo.locator('textarea');
        const height = await textarea.evaluate((element) => element.clientHeight);

        await textarea.fill('The quick brown fox jumps over the lazy dog. '.repeat(5));
        await expect
            .poll(async () => textarea.evaluate((element) => element.clientHeight))
            .toBeGreaterThan(height);
        await expectSameLayout(demo.locator('tui-textfield'));
    });
});
