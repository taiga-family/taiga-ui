import {DemoRoute} from '@demo/routes';
import {
    CHAR_NO_BREAK_SPACE,
    TuiDocumentationPagePO,
    tuiGoto,
    TuiInputCardGroupEO,
} from '@demo-playwright/utils';
import {expect, type Locator, test} from '@playwright/test';

test.describe('InputCardGroup', () => {
    let documentationPage: TuiDocumentationPagePO;

    test.describe('API', () => {
        test.use({viewport: {width: 700, height: 800}});

        let demo: Locator;

        test.beforeEach(({page}) => {
            ({demo} = new TuiDocumentationPagePO(page));
        });

        test('set value and clear after', async ({page}) => {
            await tuiGoto(page, `${DemoRoute.InputCardGroup}/API`);

            const {numberTextfield, cleanerIcon} = new TuiInputCardGroupEO(demo);
            const entryValue = '1234 4567 8910 1112'.replaceAll(' ', CHAR_NO_BREAK_SPACE);

            await numberTextfield.pressSequentially(entryValue);

            await expect(numberTextfield).toHaveValue(entryValue);
            await expect
                .soft(numberTextfield)
                .toHaveScreenshot('01-input-card-group-filled.png');

            await cleanerIcon.click();

            await expect
                .soft(numberTextfield)
                .toHaveScreenshot('02-input-card-group-cleared.png');

            // click top left corner, away from field
            await page.locator('body').click({position: {x: 0, y: 0}});

            await expect
                .soft(numberTextfield)
                .toHaveScreenshot('03-input-card-group-unfocused.png');
        });

        test('disabled input card grouped', async ({page}) => {
            await tuiGoto(page, `${DemoRoute.InputCardGroup}/API?disabled=true`);

            const {numberTextfield} = new TuiInputCardGroupEO(demo);

            await expect(numberTextfield).toHaveAttribute('disabled');
            await expect
                .soft(numberTextfield)
                .toHaveScreenshot('04-input-card-group-disabled.png');
        });
    });

    test.describe('Examples', () => {
        test.use({viewport: {width: 1280, height: 800}});

        test.beforeEach(async ({page, browserName}) => {
            await tuiGoto(page, DemoRoute.InputCardGroup);

            documentationPage = new TuiDocumentationPagePO(page);

            // TODO: why does this test keep failing in safari

            test.skip(
                browserName !== 'chromium',
                'This feature is only relevant in Chrome',
            );
        });

        test('small size hides the labels visually but keeps accessible names', async () => {
            const form = documentationPage.getExample('#small-size').locator('form');
            const group = form.getByRole('group', {name: 'Card details'});
            const cardholder = form.getByRole('textbox', {name: 'Cardholder name'});
            const {numberTextfield, expiryTextfield, cvcTextfield} =
                new TuiInputCardGroupEO(group);

            await expect(cardholder).toHaveAttribute('autocomplete', 'cc-name');
            await expect(cardholder).toBeEmpty();
            await expect(numberTextfield).toHaveAccessibleName('Card number');
            await expect.soft(form).toHaveScreenshot('18-small-size-empty.png');

            await numberTextfield.pressSequentially('5213000040395834');
            await expect(expiryTextfield).toBeFocused();
            await expect(expiryTextfield).toHaveAccessibleName('Valid through');

            await expiryTextfield.pressSequentially('0238');
            await expect(cvcTextfield).toBeFocused();
            await expect(cvcTextfield).toHaveAccessibleName('CVC/CVV');

            await cvcTextfield.pressSequentially('123');
            await cvcTextfield.press('Tab');
            await expect(cardholder).toBeFocused();
            await cardholder.fill('Alex Taylor');
            await expect.soft(form).toHaveScreenshot('19-small-size-collapsed.png');
        });

        test('input card grouped with validation', async () => {
            const example = documentationPage.getExample('#with-validation');

            const {numberTextfield, expiryTextfield, cvcTextfield, cleanerIcon} =
                new TuiInputCardGroupEO(example);

            const cardInfo = {
                number: '5213 0000 4039 5834'.replaceAll(' ', CHAR_NO_BREAK_SPACE),
                expiry: '02/38',
                cvc: '123',
            };

            await expect
                .soft(numberTextfield)
                .toHaveScreenshot('05-default-state-input-card.png');

            await numberTextfield.pressSequentially(cardInfo.number);

            await expect(numberTextfield).toHaveValue(cardInfo.number);
            await expect
                .soft(numberTextfield)
                .toHaveScreenshot('06-input-card-with-value.png');

            await numberTextfield.focus();

            await expect
                .soft(numberTextfield)
                .toHaveScreenshot('07-input-card-with-value-focus-edit-card.png');

            await numberTextfield.press('Tab');

            await expect
                .soft(numberTextfield)
                .toHaveScreenshot('08-input-card-with-value-tab-to-expired.png');

            await expiryTextfield.pressSequentially(cardInfo.expiry);

            await expect(expiryTextfield).toHaveValue(cardInfo.expiry);
            await expect
                .soft(numberTextfield)
                .toHaveScreenshot('09-input-card-with-value-expire-filled.png');

            await cvcTextfield.pressSequentially('123');

            await expect(cvcTextfield).toHaveValue(cardInfo.cvc);
            await expect
                .soft(numberTextfield)
                .toHaveScreenshot('10-input-card-with-value-cvc-filled.png');

            await cleanerIcon.click();

            await expect(numberTextfield).toBeEmpty();
            await expect
                .soft(numberTextfield)
                .toHaveScreenshot('11-input-card-with-focused-after-clear.png');

            await example.click({position: {x: 0, y: 0}});

            await expect
                .soft(numberTextfield)
                .toHaveScreenshot('12-default-state-input-card.png');
        });

        test('input card grouped with saved cards', async () => {
            const example = documentationPage.getExample('#with-saved-cards');

            const {numberTextfield, cvcTextfield, cleanerIcon} = new TuiInputCardGroupEO(
                example,
            );

            const cvc = '123';

            await expect
                .soft(numberTextfield)
                .toHaveScreenshot('13-default-prefilled-state-input-card.png');
            await expect(numberTextfield).toHaveCSS('pointer-events', /none/);
            await expect
                .soft(numberTextfield)
                .toHaveScreenshot('14-prefilled-value-cannot-be-edit.png');

            await cvcTextfield.pressSequentially(cvc);

            await expect(cvcTextfield).toHaveValue(cvc);
            await expect
                .soft(numberTextfield)
                .toHaveScreenshot('15-input-card-with-value-cvc-filled.png');

            await cleanerIcon.click();

            await expect(numberTextfield).toBeEmpty();
            await expect
                .soft(numberTextfield)
                .toHaveScreenshot('16-input-card-with-focused-after-clear.png');

            await example.click({position: {x: 0, y: 0}});

            await expect
                .soft(numberTextfield)
                .toHaveScreenshot('17-default-prefilled-state-input-card.png');
        });

        test('expired field should be clickable after reset of prefilled value', async () => {
            const example = documentationPage.getExample('#custom-labels');

            const {numberTextfield, expiryTextfield, cvcTextfield, cleanerIcon} =
                new TuiInputCardGroupEO(example);

            const cardInfo = {
                number: '5586 2000 7149 2158'.replaceAll(' ', CHAR_NO_BREAK_SPACE),
                expiry: '12/25',
            };

            await cvcTextfield.focus();

            await expect(expiryTextfield).toHaveCSS('pointer-events', 'none');

            await cleanerIcon.click();
            await numberTextfield.pressSequentially(cardInfo.number);

            await expect(numberTextfield).toHaveValue(cardInfo.number);
            await expect(expiryTextfield).toHaveCSS('pointer-events', 'auto');

            await expiryTextfield.pressSequentially(cardInfo.expiry);

            await expect(expiryTextfield).toHaveValue(cardInfo.expiry);
        });
    });
});
