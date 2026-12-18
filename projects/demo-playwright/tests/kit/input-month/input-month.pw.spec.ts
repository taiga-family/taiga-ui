import {DemoRoute} from '@demo/routes';
import {
    TuiCalendarMonthEO,
    TuiDocumentationPagePO,
    tuiGoto,
    TuiInputMonthEO,
} from '@demo-playwright/utils';
import {expect, type Locator, test} from '@playwright/test';

import {TUI_PLAYWRIGHT_MOBILE} from '../../../playwright.options';

const {describe, beforeEach} = test;

describe('InputMonth', () => {
    let example: Locator;
    let inputMonth: TuiInputMonthEO;

    describe('API', () => {
        beforeEach(({page}) => {
            example = new TuiDocumentationPagePO(page).demo;
            inputMonth = new TuiInputMonthEO(
                example.locator('tui-textfield:has([tuiInputMonth])'),
            );
        });

        describe('dropdown', () => {
            test('opens on click for NOT readonly input', async ({page}) => {
                await tuiGoto(page, `${DemoRoute.InputMonth}/API?readonly=false`);

                await expect(inputMonth.calendar).not.toBeAttached();
                await inputMonth.textfield.click();
                await expect(inputMonth.calendar).toBeAttached();
            });

            test('does NOT open on click for readonly input', async ({page}) => {
                await tuiGoto(page, `${DemoRoute.InputMonth}/API?readonly=true`);

                await expect(inputMonth.calendar).not.toBeAttached();
                await inputMonth.textfield.click();
                await expect(inputMonth.calendar).not.toBeAttached();
            });

            test('does NOT open on click for disabled input', async ({page}) => {
                await tuiGoto(page, `${DemoRoute.InputMonth}/API?disabled=true`);

                await expect(inputMonth.calendar).not.toBeAttached();
                // eslint-disable-next-line playwright/no-force-option
                await inputMonth.textfield.click({force: true});
                await expect(inputMonth.calendar).not.toBeAttached();
            });

            test('closes dropdown on the second click on the textfield', async ({
                page,
            }) => {
                await tuiGoto(page, `${DemoRoute.InputMonth}/API`);

                await inputMonth.textfield.click();
                await expect(inputMonth.calendar).toBeAttached();
                await inputMonth.textfield.click();
                await expect(inputMonth.calendar).not.toBeAttached();
            });

            test('closes on Esc', async ({page}) => {
                await tuiGoto(page, `${DemoRoute.InputMonth}/API`);

                await inputMonth.textfield.click();
                await expect(inputMonth.calendar).toBeAttached();
                await page.keyboard.press('Escape');
                await expect(inputMonth.calendar).not.toBeAttached();
            });

            test('opens dropdown after click on textfield cleaner', async ({page}) => {
                await tuiGoto(page, `${DemoRoute.InputMonth}/API`);

                await inputMonth.textfield.click();

                const calendarMonth = new TuiCalendarMonthEO(inputMonth.calendar);

                await calendarMonth.month.nth(8).click();
                await expect(inputMonth.textfield).toHaveValue('September 2020');
                await expect(inputMonth.calendar).not.toBeAttached();

                await inputMonth.cleaner.click();
                await expect(inputMonth.textfield).toHaveValue('');
                await expect(inputMonth.calendar).toBeAttached();
            });

            test('opens dropdown on click on calendar icon (disabled=false&readonly=false)', async ({
                page,
            }) => {
                await tuiGoto(
                    page,
                    `${DemoRoute.InputMonth}/API?disabled=false&readonly=false`,
                );

                await expect(inputMonth.calendar).not.toBeAttached();

                await inputMonth.clickOnIcon();
                await expect(inputMonth.calendar).toBeAttached();
            });

            test('does NOT open dropdown on click on calendar icon for disabled input', async ({
                page,
            }) => {
                await tuiGoto(
                    page,
                    `${DemoRoute.InputMonth}/API?disabled=true&readonly=false`,
                );

                await expect(inputMonth.calendar).not.toBeAttached();

                await inputMonth.clickOnIcon({force: true});
                await expect(inputMonth.calendar).not.toBeAttached();
            });

            test('does NOT open dropdown on click on calendar icon for readonly input', async ({
                page,
            }) => {
                await tuiGoto(
                    page,
                    `${DemoRoute.InputMonth}/API?disabled=false&readonly=true`,
                );

                await expect(inputMonth.calendar).not.toBeAttached();

                await inputMonth.clickOnIcon();
                await expect(inputMonth.calendar).not.toBeAttached();
            });

            describe('with enabled native picker', () => {
                test.use(TUI_PLAYWRIGHT_MOBILE);

                beforeEach(async ({page}) => {
                    await tuiGoto(page, DemoRoute.InputMonth);
                    example = new TuiDocumentationPagePO(page).getExample(
                        '#native-picker',
                    );
                    inputMonth = new TuiInputMonthEO(
                        example.locator('tui-textfield:has([tuiInputMonth])'),
                    );
                });

                test('does NOT open desktop dropdown on click', async () => {
                    await inputMonth.host.click();
                    await expect(inputMonth.calendar).not.toBeAttached();
                });

                test('does NOT open desktop dropdown on cleaner click', async () => {
                    await inputMonth.host.click();
                    await inputMonth.nativePicker.fill('2025-04');
                    await expect(inputMonth.textfield).toHaveValue('April 2025');
                    await expect(inputMonth.calendar).not.toBeAttached();

                    await inputMonth.cleaner.click();
                    await expect(inputMonth.textfield).toHaveValue('');
                    await expect(inputMonth.calendar).not.toBeAttached();
                });

                test('does NOT open desktop dropdown on calendar icon click', async () => {
                    await inputMonth.clickOnIcon();
                    await expect(inputMonth.calendar).not.toBeAttached();
                });
            });
        });

        describe('Keyboard clearing', () => {
            const selectMonth = async (): Promise<void> => {
                await inputMonth.textfield.click();
                await new TuiCalendarMonthEO(inputMonth.calendar).month.nth(8).click();
                await expect(inputMonth.textfield).toHaveValue('September 2020');
            };

            [true, false].forEach((cleanerEnabled) => {
                describe(`tuiTextfieldCleaner=${cleanerEnabled}`, () => {
                    beforeEach(async ({page}) => {
                        await tuiGoto(
                            page,
                            `${DemoRoute.InputMonth}/API?tuiTextfieldCleaner=${cleanerEnabled}`,
                        );
                        await selectMonth();
                        await inputMonth.textfield.click();

                        await expect(inputMonth.calendar).toBeAttached();
                    });

                    test('Backspace', async ({page}) => {
                        await page.keyboard.press('Backspace');
                        await expect(inputMonth.textfield).toHaveValue(
                            cleanerEnabled ? '' : 'September 2020',
                        );
                    });

                    test('Delete', async ({page}) => {
                        await page.keyboard.press('ControlOrMeta+A');
                        await page.keyboard.press('Delete');
                        await expect(inputMonth.textfield).toHaveValue(
                            cleanerEnabled ? '' : 'September 2020',
                        );
                    });
                });
            });

            describe('updates form control value', () => {
                (['Home', 'End'] as const).forEach((caret) => {
                    ['Backspace', 'Delete'].forEach((key) => {
                        test(`caret at ${caret} + ${key} => form control value is null`, async ({
                            page,
                        }) => {
                            await tuiGoto(
                                page,
                                `${DemoRoute.InputMonth}/API?sandboxExpanded=true&tuiTextfieldCleaner=true`,
                            );

                            const documentationPage = new TuiDocumentationPagePO(page);

                            await selectMonth();
                            await expect(documentationPage.value).toContainText(
                                '2020-09',
                            );

                            await inputMonth.textfield.click();
                            await page.keyboard.press(caret);
                            await page.keyboard.press(key);

                            await expect(inputMonth.textfield).toHaveValue('');
                            await expect(documentationPage.value).toContainText(
                                '"value": null',
                            );
                        });
                    });
                });
            });
        });
    });

    describe('Examples', () => {
        beforeEach(async ({page}) => {
            await tuiGoto(page, DemoRoute.InputMonth);
        });

        describe('Dropdown customization', () => {
            let dropdown!: Locator;

            beforeEach(({page}) => {
                example = new TuiDocumentationPagePO(page).getExample(
                    '#dropdown-customization',
                );
                inputMonth = new TuiInputMonthEO(
                    example.locator('tui-textfield:has([tuiInputMonth])'),
                );
                dropdown = page.locator('tui-dropdown');
            });

            test('displays custom option on dropdown', async () => {
                await inputMonth.textfield.click();

                await expect
                    .soft(dropdown)
                    .toHaveScreenshot('input-month-with-dropdown-customization.png');
            });

            test('closes dropdown after click on custom option', async () => {
                await inputMonth.textfield.click();
                await expect(inputMonth.calendar).toBeAttached();

                await dropdown.locator('button', {hasText: "My wife's birthday"}).click();
                await expect(inputMonth.calendar).not.toBeAttached();
                await expect(inputMonth.textfield).toHaveValue('March 1998');
            });
        });

        describe('Month range', () => {
            beforeEach(({page}) => {
                example = new TuiDocumentationPagePO(page).getExample('#range-mode');
                inputMonth = new TuiInputMonthEO(
                    example.locator('tui-textfield:has([tuiInputMonthRange])'),
                );
            });

            test('range select', async () => {
                await inputMonth.textfield.click();

                const calendarMonth = new TuiCalendarMonthEO(inputMonth.calendar);

                await calendarMonth.month.nth(1).click();
                await calendarMonth.month.nth(4).click();

                await expect(inputMonth.textfield).toHaveValue(
                    'February 2020 – May 2020',
                );
                await expect(inputMonth.calendar).not.toBeAttached();
            });

            test('disabled items', async () => {
                await inputMonth.textfield.click();

                const calendarMonth = new TuiCalendarMonthEO(inputMonth.calendar);

                await calendarMonth.month.nth(1).click();
                await expect(async () => {
                    await calendarMonth.month.nth(3).click();
                }).rejects.toThrow();

                await expect(inputMonth.textfield).toHaveValue('');
                await expect(example).toHaveScreenshot(
                    'input-month-range-disabled-items.png',
                );
            });
        });

        describe('Experimental calendar', () => {
            let range: Locator;
            let calendar: Locator;

            const month = (name: string): Locator =>
                calendar
                    .locator('tui-data-grid:not([inert])')
                    .getByRole('button', {name, disabled: false});

            beforeEach(async ({page}) => {
                range = new TuiDocumentationPagePO(page)
                    .getExample('#experimental-calendar')
                    .locator('input[tuiInputMonthRange]');
                calendar = page.locator('tui-dropdown tui-calendar');

                await range.click();
            });

            test('selects a month range across years', async () => {
                await month('November').click();
                await calendar.getByRole('button', {name: 'Next'}).click();
                await month('February').click();

                await expect(range).toHaveValue('November 2020 – February 2021');
                await expect(calendar).not.toBeAttached();
            });

            test('keeps the range open when switching from keyboard to mouse', async () => {
                await calendar.getByRole('button', {name: 'Next'}).click();
                await month('February').press('Enter');
                await expect(month('February')).toBeFocused();
                await calendar.getByRole('button', {name: 'Previous'}).click();
                await month('November').click();

                await expect(range).toHaveValue('November 2020 – February 2021');
            });
        });

        describe('Native picker', () => {
            test.use(TUI_PLAYWRIGHT_MOBILE);

            beforeEach(async ({page}) => {
                await tuiGoto(page, DemoRoute.InputMonth);
                example = new TuiDocumentationPagePO(page).getExample('#native-picker');
                inputMonth = new TuiInputMonthEO(
                    example.locator('tui-textfield:has([tuiInputMonth])'),
                );
            });

            test('is clickable', async () => {
                await inputMonth.nativePicker.click();
                await expect(inputMonth.nativePicker).toBeFocused();
            });
        });
    });
});
