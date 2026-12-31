import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, test} from '@playwright/test';

import {TUI_PLAYWRIGHT_MOBILE} from '../../../playwright.options';

test.describe('SwipeActions', () => {
    test.use({...TUI_PLAYWRIGHT_MOBILE, hasTouch: true});

    for (const dir of ['ltr', 'rtl']) {
        test(`opens and closes in ${dir}`, async ({page}) => {
            await tuiGoto(page, DemoRoute.SwipeActions);

            const row = page.locator('#custom tui-swipe-actions');
            const actions = row.locator('.t-actions');

            await row.evaluate((el, dir) => el.setAttribute('dir', dir), dir);
            await row.scrollIntoViewIfNeeded();
            await expect(row).toHaveCSS('overscroll-behavior-x', 'none');
            await row.evaluate((el, dir) => {
                el.scrollLeft = dir === 'rtl' ? -el.scrollWidth : el.scrollWidth;
            }, dir);
            await expect(actions).toBeInViewport({ratio: 0.99});
            await expect.soft(actions).toHaveCSS('padding-inline-start', '16px');
            await expect(row).toHaveCSS('overscroll-behavior-x', 'contain');

            await row.evaluate((el) => el.scrollTo(0, 0));
            await expect(row).toHaveCSS('overscroll-behavior-x', 'none');
        });

        test(`onboarding reveals the actions and returns in ${dir}`, async ({page}) => {
            await page.emulateMedia({reducedMotion: 'no-preference'});
            await page.goto(DemoRoute.SwipeActions);

            const example = new TuiDocumentationPagePO(page).getExample('#onboarding');
            const row = example.locator('tui-swipe-actions').first();
            const lastAction = row.locator('[tuiSwipeAction]').last();
            const play = example.getByRole('button', {name: 'Play'});
            const style = await page.addStyleTag({
                content: '#onboarding * { animation-play-state: paused !important; }',
            });

            await example.evaluate((el, dir) => el.setAttribute('dir', dir), dir);
            await row.scrollIntoViewIfNeeded();
            await play.click();
            await expect(play).toBeDisabled();
            await row.evaluate((el) => {
                const [onboarding] = el.getAnimations();
                const end = Number(onboarding?.effect?.getComputedTiming().endTime);

                for (const animation of el.getAnimations({subtree: true})) {
                    animation.currentTime = end / 2;
                }
            });
            await expect(lastAction).toBeInViewport({ratio: 0.99});

            await style.evaluate((el) => el.parentNode?.removeChild(el));
            await expect(play).toBeEnabled();
            await expect(lastAction).not.toBeInViewport({ratio: 0.01});
        });
    }
});
