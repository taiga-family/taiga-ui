import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, test} from '@playwright/test';

test.describe('TuiScrollbar', () => {
    for (const dir of ['rtl', 'ltr']) {
        const delta = dir === 'rtl' ? -12 : 12;

        test(`off-center drag in ${dir} inside RTL`, async ({page}) => {
            await tuiGoto(page, DemoRoute.Scrollbar);
            const example = new TuiDocumentationPagePO(page).getExample('#horizontal');
            const scrollbar = example.locator('tui-scrollbar');
            const thumb = scrollbar.locator('.t-bar_horizontal .t-thumb');

            await example.evaluate((el) => el.setAttribute('dir', 'rtl'));
            await scrollbar.evaluate((el, dir) => el.setAttribute('dir', dir), dir);
            await thumb.hover();

            const {x, y} = (await thumb.boundingBox())!;
            const target = x + delta;

            await page.mouse.move(x + 5, y + 5);
            await page.mouse.down();
            await page.mouse.move(target + 5, y + 5);
            await page.mouse.up();

            await expect
                .poll(async () => Math.abs((await thumb.boundingBox())!.x - target))
                .toBeLessThan(2);
        });
    }

    test('nested scrollbar on Parent paragraph hover', async ({page}) => {
        await tuiGoto(page, DemoRoute.Scrollbar);

        const documentationPage = new TuiDocumentationPagePO(page);
        const example = documentationPage.getExample('#nested-scrollbar');

        await example.locator('p').filter({hasText: 'Parent'}).hover();
        await expect(example).toHaveScreenshot('scrollbar-nested-hover-parent.png');
    });
});
