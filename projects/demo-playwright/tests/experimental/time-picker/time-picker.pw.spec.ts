import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, test} from '@playwright/test';

test.describe('TimePicker', () => {
    test('updates numeric segments with wraparound and resets from the model', async ({
        page,
    }) => {
        await tuiGoto(page, DemoRoute.TimePicker);

        const example = new TuiDocumentationPagePO(page).getExample('#basic');
        const wheels = example.locator('tui-scroll-wheel');
        const time = example.locator('time');
        const milliseconds = wheels.nth(3);

        await expect(wheels).toHaveCount(4);
        await expect(time).toHaveText('14:23');
        await milliseconds.evaluate((wheel) =>
            wheel.scrollBy({top: -wheel.clientHeight / 7, behavior: 'instant'}),
        );
        await expect(time).toHaveText('14:23:00.999');

        await example.getByRole('button', {name: 'Reset'}).click();
        await expect(time).toHaveText('14:23');
        await milliseconds.evaluate((wheel) =>
            wheel.scrollBy({top: wheel.clientHeight / 7, behavior: 'instant'}),
        );
        await expect(time).toHaveText('14:23:00.001');
    });

    test('switches AM and PM without changing the other segments', async ({page}) => {
        await page.emulateMedia({reducedMotion: 'no-preference'});
        await tuiGoto(page, DemoRoute.TimePicker);

        const example = new TuiDocumentationPagePO(page).getExample('#basic');
        const period = example.locator('[waIntersectionRoot][waIntersectionObserver]');
        const time = example.locator('time');

        await expect
            .poll(async () => period.evaluate(({scrollTop}) => scrollTop))
            .toBeGreaterThan(0);
        await expect(time).toHaveText('14:23');

        await period.evaluate((element) =>
            element.scrollTo({top: 0, behavior: 'instant'}),
        );
        await expect(time).toHaveText('02:23');

        await period.evaluate((element) =>
            element.scrollTo({top: element.scrollHeight, behavior: 'instant'}),
        );
        await expect(time).toHaveText('14:23');
    });
});
