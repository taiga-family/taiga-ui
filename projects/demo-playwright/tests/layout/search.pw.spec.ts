import {DemoRoute} from '@demo/routes';
import {tuiGoto} from '@demo-playwright/utils';
import {expect, test} from '@playwright/test';

test('active filter badge moves toward the left edge in RTL', async ({page}) => {
    await tuiGoto(page, DemoRoute.Search);
    const filters = page.locator('#filters tui-search-filters');
    const button = filters.locator('[tuiSearchFilter]');

    await filters.locator('input').first().fill('Taiga');
    await filters.evaluate((el) => {
        el.setAttribute('dir', 'rtl');
        el.style.maxWidth = '10rem';
    });
    await expect(button).toHaveClass(/_active/);

    const offset = await button.evaluate(
        (el) => new DOMMatrix(getComputedStyle(el, '::after').transform).m41,
    );

    expect(offset).toBeLessThan(0);
});
