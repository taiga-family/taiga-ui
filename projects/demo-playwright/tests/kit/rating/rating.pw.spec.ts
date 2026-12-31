import {DemoRoute} from '@demo/routes';
import {tuiGoto} from '@demo-playwright/utils';
import {expect, test} from '@playwright/test';

test('fractional rating follows the closest direction', async ({page}) => {
    await tuiGoto(page, DemoRoute.Rating);
    const example = page.locator('#static');
    const rating = example.locator('tui-rating');
    const filled = rating.locator('.t-icon_blank + .t-icon');
    const clip = await filled.evaluate((el) => getComputedStyle(el).clipPath);

    await example.evaluate((el) => el.setAttribute('dir', 'rtl'));
    await expect(filled).not.toHaveCSS('clip-path', clip);
    await expect(rating.locator('.t-icon_blank')).toHaveCSS('clip-path', clip);

    await rating.evaluate((el) => el.setAttribute('dir', 'ltr'));
    await expect.soft(rating).toHaveScreenshot('fractional-rating-ltr-in-rtl.png');
    await expect(filled).toHaveCSS('clip-path', clip);
});
