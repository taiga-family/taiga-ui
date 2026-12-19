import {DemoRoute} from '@demo/routes';
import {expect, test} from '@playwright/test';

test('floating iOS search cancel button enters from the left in RTL', async ({page}) => {
    await page.emulateMedia({reducedMotion: 'no-preference'});
    await page.goto(DemoRoute.SearchBar);
    const form = page.locator('#i-os-floating form[tuiSearchBar]');

    await form.evaluate((el) => el.setAttribute('dir', 'rtl'));
    await page.addStyleTag({
        content: '[tuiButtonX] { animation-play-state: paused !important; }',
    });
    await form.locator('input').focus();
    await expect(form.locator('[tuiButtonX]')).toHaveCSS('translate', /^-/);
});
