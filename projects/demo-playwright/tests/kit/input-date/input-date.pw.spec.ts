import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto, TuiInputDatePO} from '@demo-playwright/utils';
import {expect, test} from '@playwright/test';

test.describe('InputDate', () => {
    test.describe('API', () => {
        let documentationPage!: TuiDocumentationPagePO;
        let inputDate!: TuiInputDatePO;

        test.use({
            viewport: {
                width: 400,
                height: 500,
            },
        });

        test.beforeEach(({page}) => {
            documentationPage = new TuiDocumentationPagePO(page);
            inputDate = new TuiInputDatePO(
                documentationPage.apiPageExample.locator(
                    'tui-textfield:has(input[tuiInputDate])',
                ),
            );
        });

        test('year picker shows years with disabledItemHandler', async ({page}) => {
            await tuiGoto(page, `${DemoRoute.InputDate}/API?disabledItemHandler$=1`);

            await inputDate.textfield.scrollIntoViewIfNeeded();
            await inputDate.textfield.click();
            await inputDate.calendar.getByRole('button', {name: '2020'}).click();

            await expect(
                inputDate.calendar
                    .getByTestId('tui-calendar-year__cell')
                    .filter({hasText: '2020'}),
            ).toBeVisible();

            await documentationPage.prepareBeforeScreenshot();

            await expect.soft(page).toHaveScreenshot('01-input-date.png');
        });
    });
});
