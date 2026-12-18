import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, test} from '@playwright/test';

test.describe('Table', () => {
    test('footer pagination follows the inline end of the table', async ({page}) => {
        await tuiGoto(page, DemoRoute.Table);
        const example = new TuiDocumentationPagePO(page).getExample('#footer');
        const pagination = example.locator('caption tui-pagination');

        await expect(pagination).toHaveCSS('float', 'right');
        await example.evaluate((element) => element.setAttribute('dir', 'rtl'));
        await expect(pagination).toHaveCSS('float', 'left');
        await example
            .locator('table')
            .evaluate((element) => element.setAttribute('dir', 'ltr'));
        await expect(pagination).toHaveCSS('float', 'right');
    });

    test('table input stays at the top and accepts clicks at the bottom of a growing row', async ({
        page,
    }) => {
        await tuiGoto(page, DemoRoute.Table);
        const example = new TuiDocumentationPagePO(page).getExample('#controls');
        const input = page.getByPlaceholder('Default table style');
        const cell = example.getByRole('cell').filter({has: input});
        const height = await cell.evaluate((element) => element.clientHeight);

        await example.getByPlaceholder('Textarea').fill('One\nTwo\nThree');
        await expect
            .poll(async () => cell.evaluate((element) => element.clientHeight))
            .toBeGreaterThan(height + 10);

        const bottom = await cell.evaluate((element) => element.clientHeight - 5);

        await cell.click({position: {x: 20, y: bottom}});
        await expect(input).toBeFocused();
        await page.keyboard.type('Editable');
        await expect(input).toHaveValue('Editable');
        await expect(input).toHaveJSProperty('offsetTop', 0);
        await expect(example.locator('table')).toHaveScreenshot('table-controls.png');
    });

    for (const dir of ['ltr', 'rtl']) {
        const offset = dir === 'ltr' ? 4 : -4;

        test(`dragging the column divider in ${dir}`, async ({page}) => {
            await tuiGoto(page, DemoRoute.Table);
            const example = new TuiDocumentationPagePO(page).getExample('#resizing');
            const header = example.getByRole('columnheader', {name: 'Name'});

            await example.evaluate((el, dir) => el.setAttribute('dir', dir), dir);
            await header.locator('.t-bar').hover();

            const {x, y, width} = (await header.boundingBox())!;

            await page.mouse.down();
            await page.mouse.move(dir === 'rtl' ? x - 50 : x + width + 50, y + 10);
            await page.mouse.up();

            await expect
                .soft(example.locator('table'))
                .toHaveScreenshot(`resized-${dir}.png`);
            await expect
                .poll(async () => (await header.boundingBox())!.width)
                .toBeGreaterThan(width + 45);
        });

        test(`table range inputs meet in the middle in ${dir}`, async ({page}) => {
            await tuiGoto(page, DemoRoute.Table);
            const example = new TuiDocumentationPagePO(page).getExample('#controls');
            const field = example.locator('tui-input-range tui-textfield');
            const inputs = field.locator('input[tuiInputNumber]');

            await example.evaluate(
                (element, direction) => element.setAttribute('dir', direction),
                dir,
            );

            const middle = await field.evaluate((element) => element.clientWidth / 2);

            await field.click({position: {x: middle - offset, y: 10}});
            await expect(inputs.first()).toBeFocused();
            await field.click({position: {x: middle + offset, y: 10}});
            await expect(inputs.last()).toBeFocused();
        });
    }

    test('Dynamic column', async ({page}) => {
        await tuiGoto(page, DemoRoute.Table);
        const example = new TuiDocumentationPagePO(page).getExample('#columns');
        const addColumnButton = example.locator('button').first();

        await addColumnButton.click();

        await expect.soft(example).toHaveScreenshot('01-table-dynamic.png');
    });

    test('Expandable rows use the height of wrapped table cells', async ({page}) => {
        await tuiGoto(page, DemoRoute.Table);
        const example = new TuiDocumentationPagePO(page).getExample(
            '#expandable-rows-with-wrapped-text',
        );

        const expand = example.locator('tbody[tuiTableExpand]');
        const rows = expand.locator('tr');
        const filler = expand.locator('.t-filler');
        const toggle = example.getByRole('button', {name: 'Toggle'});

        await expect(rows.first()).toBeHidden();
        await toggle.click();
        await expect(rows.first()).toBeVisible();

        const height = await rows.evaluateAll((elements) =>
            elements.reduce((sum, row) => sum + row.getBoundingClientRect().height, 0),
        );

        const measured = await filler.evaluate((element) =>
            Number.parseFloat(element.style.getPropertyValue('--t-height')),
        );

        expect(Math.abs(measured - height)).toBeLessThan(1);

        await toggle.click();
        await expect(rows.first()).toBeHidden();
    });

    test('Virtual scroll sorting example', async ({page}) => {
        await tuiGoto(page, DemoRoute.Table);
        const example = new TuiDocumentationPagePO(page).getExample('#virtual-scroll');
        const age = example.locator('th').filter({hasText: 'Age'});

        await expect.soft(example).toHaveScreenshot('02-table-age-no-sort.png');

        await age.click();
        await expect.soft(example).toHaveScreenshot('02-table-age-asc.png');

        await age.click();
        await expect.soft(example).toHaveScreenshot('02-table-age-desc.png');

        await age.click();
        await expect.soft(example).toHaveScreenshot('02-table-age-cleared.png');

        await age.click();
        await expect.soft(example).toHaveScreenshot('02-table-age-asc-again.png');
    });

    test('Editable sorting example', async ({page}) => {
        await tuiGoto(page, DemoRoute.Table);
        const example = new TuiDocumentationPagePO(page).getExample('#editable');
        const total = example.locator('th').filter({hasText: 'Total'});

        await expect.soft(example).toHaveScreenshot('03-table-total-no-sort.png');

        await total.click();
        await expect.soft(example).toHaveScreenshot('03-table-total-asc.png');

        await total.click();
        await expect.soft(example).toHaveScreenshot('03-table-total-desc.png');

        await total.click();
        await expect.soft(example).toHaveScreenshot('03-total-cleared.png');

        await total.click();
        await expect.soft(example).toHaveScreenshot('03-total-asc-again.png');
    });

    test('tuiSort directive', async ({page}) => {
        await tuiGoto(page, DemoRoute.Table);
        const example = new TuiDocumentationPagePO(page).getExample('#sorting');
        const name = example.locator('th').filter({hasText: 'Name'});
        const dateOfBirth = example.locator('th').filter({hasText: 'Date of Birth'});
        const age = example.locator('th').filter({hasText: 'Age'});

        await example.scrollIntoViewIfNeeded();
        await example.locator('[tuiCheckbox]').click();

        await expect
            .soft(example)
            .toHaveScreenshot('04-table-with-tui-sort-by-1-default.png');

        for (let i = 1; i <= 3; i++) {
            await name.click();
            await expect
                .soft(example)
                .toHaveScreenshot(`04-table-with-tui-sort-by-2-${i}-name.png`);
        }

        for (let i = 1; i <= 3; i++) {
            await age.click();
            await expect
                .soft(example)
                .toHaveScreenshot(`04-table-with-tui-sort-by-3-${i}-age.png`);
        }

        for (let i = 1; i <= 3; i++) {
            await dateOfBirth.click();
            await expect
                .soft(example)
                .toHaveScreenshot(`04-table-with-tui-sort-by-4-${i}-dob.png`);
        }
    });

    test('Reorder columns using the keyboard without losing items', async ({page}) => {
        await tuiGoto(page, DemoRoute.Table);
        const example = new TuiDocumentationPagePO(page).getExample('#sorting');

        await example.getByRole('button', {name: 'Columns'}).click();

        const reorder = page.locator('tui-reorder');
        const buttons = reorder.locator('button');

        await expect(reorder.locator('tui-tile')).toHaveCount(3);
        await expect(example.locator('thead th')).toHaveText([
            'Name',
            'Date of Birth',
            'Age',
        ]);

        await buttons.first().focus();
        await buttons.first().press('ArrowDown');

        await expect(reorder.locator('tui-tile')).toHaveCount(3);
        await expect(example.locator('thead th')).toHaveText([
            'Date of Birth',
            'Name',
            'Age',
        ]);

        await buttons.first().press('ArrowUp');

        await expect(example.locator('thead th')).toHaveText([
            'Name',
            'Date of Birth',
            'Age',
        ]);
    });

    test('Checkboxes', async ({page}) => {
        await tuiGoto(page, DemoRoute.Table);
        const example = new TuiDocumentationPagePO(page).getExample('#custom');
        const checkboxes = await example.locator('input[type="checkbox"]').all();

        checkboxes.at(1)?.click();

        await page.waitForTimeout(100);
        await expect.soft(example).toHaveScreenshot('02-checkboxes-1.png');

        checkboxes.at(2)?.click();

        await page.waitForTimeout(100);
        await expect.soft(example).toHaveScreenshot('02-checkboxes-2.png');

        checkboxes.at(3)?.click();

        await page.waitForTimeout(100);
        await expect.soft(example).toHaveScreenshot('02-checkboxes-3.png');

        checkboxes.at(3)?.click();

        await page.waitForTimeout(100);
        await expect.soft(example).toHaveScreenshot('02-checkboxes-4.png');

        checkboxes.at(0)?.click();

        await page.waitForTimeout(100);
        await expect.soft(example).toHaveScreenshot('02-checkboxes-5.png');

        checkboxes.at(0)?.click();

        await page.waitForTimeout(100);
        await expect.soft(example).toHaveScreenshot('02-checkboxes-6.png');
    });
});
