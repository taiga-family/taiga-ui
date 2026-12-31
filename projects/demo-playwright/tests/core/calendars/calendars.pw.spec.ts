import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, test} from '@playwright/test';

test.describe('Calendars', () => {
    test.use({viewport: {width: 720, height: 700}});

    test('multi-month calendar advances one month in LTR inside RTL', async ({page}) => {
        await tuiGoto(page, DemoRoute.CalendarExperimental);
        const example = new TuiDocumentationPagePO(page).getExample('#multiple');
        const calendar = example.locator('tui-calendar');
        const titles = calendar.locator('header > [tuiLink]');

        await example.evaluate((el) => el.setAttribute('dir', 'rtl'));
        await calendar.evaluate((el) => el.setAttribute('dir', 'ltr'));
        await expect(titles).toHaveText(['September 2020', 'October 2020']);

        await calendar.locator('header > [tuiIconButton]').last().click();
        await expect(titles).toHaveText(['October 2020', 'November 2020']);

        await titles.first().press('ArrowLeft');
        await expect(titles).toHaveText(['September 2020', 'October 2020']);
    });

    test('Calendar', async ({page}) => {
        await tuiGoto(
            page,
            `${DemoRoute.Calendar}/API?value$=2&maxViewedMonth$=1&max$=0`,
        );
        const {demo} = new TuiDocumentationPagePO(page);
        const calendar = demo.locator('tui-calendar').first();

        await expect(calendar).toBeVisible();

        await calendar.scrollIntoViewIfNeeded();

        await expect.soft(calendar).toHaveScreenshot('01-calendar.png');
    });

    test('Open calendar from start value', async ({page}) => {
        await tuiGoto(page, `${DemoRoute.Calendar}/API?value$=2`);
        const {demo} = new TuiDocumentationPagePO(page);
        const calendar = demo.locator('tui-calendar').first();

        await expect(calendar).toBeVisible();

        await calendar.scrollIntoViewIfNeeded();

        await expect.soft(calendar).toHaveScreenshot('01-calendar-is-april-2020.png');
    });

    test('Set range between two days', async ({page}) => {
        await tuiGoto(page, `${DemoRoute.Calendar}/API?value$=1`);
        const {demo} = new TuiDocumentationPagePO(page);
        const calendar = demo.locator('tui-calendar').first();

        await expect(calendar).toBeVisible();

        await calendar.scrollIntoViewIfNeeded();

        await expect.soft(calendar).toHaveScreenshot('01-range-calendar.png');
    });

    test('Month', async ({page}) => {
        await tuiGoto(page, `${DemoRoute.CalendarMonth}/API?year$=1&value$=2`);
        const {demo} = new TuiDocumentationPagePO(page);
        const calendar = demo.locator('tui-calendar-month').first();

        await expect(calendar).toBeVisible();

        await calendar.scrollIntoViewIfNeeded();

        await expect.soft(calendar).toHaveScreenshot('01-calendar-month.png');
    });

    test('Use initial year from value', async ({page}) => {
        await tuiGoto(page, `${DemoRoute.CalendarMonth}/API?year=null&value$=2`);
        const {demo} = new TuiDocumentationPagePO(page);
        const calendar = demo.locator('tui-calendar-month').first();

        await expect(calendar).toBeVisible();

        await calendar.scrollIntoViewIfNeeded();

        await expect.soft(calendar).toHaveScreenshot('inital-calendar-month.png');
    });
});
