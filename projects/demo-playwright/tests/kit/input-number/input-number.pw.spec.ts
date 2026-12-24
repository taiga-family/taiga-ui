import {DemoRoute} from '@demo/routes';
import {
    CHAR_EM_DASH,
    CHAR_EN_DASH,
    CHAR_HYPHEN,
    CHAR_MINUS,
    CMD,
    InputNumberPO,
    TuiDocumentationApiPagePO,
    TuiDocumentationPagePO,
    tuiGoto,
} from '@demo-playwright/utils';
import {expect, type Locator, test} from '@playwright/test';

const {describe, beforeEach} = test;

describe('InputNumber', () => {
    let example: Locator;
    let value: Locator;
    let inputNumber: InputNumberPO;

    describe('API', () => {
        beforeEach(({page}) => {
            example = new TuiDocumentationApiPagePO(page).demo;
            value = new TuiDocumentationApiPagePO(page).value;
            inputNumber = new InputNumberPO(
                example.locator('tui-textfield:has([tuiInputNumber])'),
            );
        });

        describe('[min] prop', () => {
            describe('[min] property is positive number', () => {
                test('rejects minus sign', async ({page}) => {
                    await tuiGoto(page, `${DemoRoute.InputNumber}/API?min=5`);
                    await inputNumber.textfield.fill(
                        `${CHAR_MINUS}${CHAR_HYPHEN}${CHAR_EN_DASH}${CHAR_EM_DASH}9`,
                    );

                    await expect(inputNumber.textfield).toHaveValue('9');
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        1,
                    );
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionEnd',
                        1,
                    );
                });

                test('validates positive value (less than [min]) only on blur', async ({
                    page,
                }) => {
                    await tuiGoto(page, `${DemoRoute.InputNumber}/API?min=5`);
                    await inputNumber.textfield.fill('2');

                    await expect(inputNumber.textfield).toHaveValue('2');
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        1,
                    );
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionEnd',
                        1,
                    );

                    await inputNumber.textfield.blur();

                    await expect(inputNumber.textfield).toHaveValue('5');
                });

                test('allows to enter multi-length positive value (which is less than [min])', async ({
                    page,
                }) => {
                    await tuiGoto(page, `${DemoRoute.InputNumber}/API?min=100`);

                    await inputNumber.textfield.fill('3'); // less than min

                    await expect(inputNumber.textfield).toHaveValue('3');

                    await inputNumber.textfield.pressSequentially('3'); // still less than min

                    await expect(inputNumber.textfield).toHaveValue('33');

                    await inputNumber.textfield.fill('333'); // more than min

                    await expect(inputNumber.textfield).toHaveValue('333');
                });
            });

            describe('[min] property is negative number', () => {
                beforeEach(async ({page}) => {
                    await tuiGoto(page, `${DemoRoute.InputNumber}/API?min=-5`);

                    await inputNumber.textfield.clear();
                });

                test('immediately validates negative value', async () => {
                    await inputNumber.textfield.fill('-10'); // less than [min]

                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        2,
                    );
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionEnd',
                        2,
                    );
                    await expect(inputNumber.textfield).toHaveValue(`${CHAR_MINUS}5`);
                });

                test('do not touch any positive value', async ({page}) => {
                    await inputNumber.textfield.fill('1');

                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        1,
                    );
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionEnd',
                        1,
                    );
                    await expect(inputNumber.textfield).toHaveValue('1');

                    await inputNumber.textfield.pressSequentially('0');

                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        2,
                    );
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionEnd',
                        2,
                    );
                    await expect(inputNumber.textfield).toHaveValue('10');

                    await inputNumber.textfield.blur();

                    await expect(inputNumber.textfield).toHaveValue('10');

                    await page.waitForTimeout(100); // to be sure that value is not changed even in case of some async validation

                    await expect(inputNumber.textfield).toHaveValue('10');
                });
            });
        });

        describe('[max] prop', () => {
            describe('[max] property is negative number', () => {
                beforeEach(async ({page}) => {
                    await tuiGoto(page, `${DemoRoute.InputNumber}/API?max=-5`);
                });

                test('validates negative value only on blur', async ({page}) => {
                    await inputNumber.textfield.fill('-1'); // more than [max]
                    await page.waitForTimeout(100); // to be sure that value is not changed even in case of some async validation

                    await expect(inputNumber.textfield).toHaveValue(`${CHAR_MINUS}1`);
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        2,
                    );
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionEnd',
                        2,
                    );

                    await inputNumber.textfield.blur();

                    await expect(inputNumber.textfield).toHaveValue(`${CHAR_MINUS}5`);
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        2,
                    );
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionEnd',
                        2,
                    );
                });
            });

            describe('[max] property is positive number', () => {
                beforeEach(async ({page}) => {
                    await tuiGoto(page, `${DemoRoute.InputNumber}/API?max=12`);
                });

                test('immediately validates positive value', async () => {
                    await inputNumber.textfield.fill('19'); // more than max

                    await expect(inputNumber.textfield).toHaveValue('12');
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        2,
                    );
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionEnd',
                        2,
                    );
                });

                test('do not touch any negative value', async ({page}) => {
                    await inputNumber.textfield.fill('-1');

                    await expect(inputNumber.textfield).toHaveValue(`${CHAR_MINUS}1`);
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        2,
                    );
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionEnd',
                        2,
                    );

                    await page.keyboard.down('9');

                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        3,
                    );
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionEnd',
                        3,
                    );
                    await expect(inputNumber.textfield).toHaveValue(`${CHAR_MINUS}19`);

                    await page.waitForTimeout(100); // to ensure that value is not changed even in case of some async validation

                    await expect(inputNumber.textfield).toHaveValue(`${CHAR_MINUS}19`);
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        3,
                    );
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionEnd',
                        3,
                    );
                });
            });
        });

        describe('[step] prop', () => {
            test.use({viewport: {width: 350, height: 500}});

            test('keeps the end icon inside the readonly input', async ({page}) => {
                await tuiGoto(
                    page,
                    `${DemoRoute.InputNumber}/API?iconEnd=@tui.search&step=1&readonly=true`,
                );
                await inputNumber.textfield.scrollIntoViewIfNeeded();

                await expect
                    .soft(inputNumber.host)
                    .toHaveScreenshot('input-number-readonly-with-step-and-end-icon.png');

                await expect
                    .poll(async () =>
                        inputNumber.textfield.evaluate((input) => {
                            const host = input.closest('tui-textfield');
                            const {right, top, height} = input.getBoundingClientRect();
                            const iconWidth = Number.parseFloat(
                                getComputedStyle(host!, '::after').width,
                            );

                            // Hit-testing the ::after icon returns its host.
                            return (
                                document.elementFromPoint(
                                    right - iconWidth / 2,
                                    top + height / 2,
                                ) === host
                            );
                        }),
                    )
                    .toBe(true);
            });

            describe('[step]=1 & initially empty textfield', () => {
                beforeEach(async ({page}) => {
                    await tuiGoto(page, `${DemoRoute.InputNumber}/API?step=1`);

                    await expect(inputNumber.textfield).toHaveValue('');
                });

                test('sets 1 on increase button click', async () => {
                    await inputNumber.stepUp.click();

                    await expect(inputNumber.textfield).toHaveValue('1');
                });

                test('sets 1 on keyboard ArrowUp press', async () => {
                    await inputNumber.textfield.press('ArrowUp');

                    await expect(inputNumber.textfield).toHaveValue('1');
                });

                test('sets -1 on decrease button click', async () => {
                    await inputNumber.stepDown.click();

                    await expect(inputNumber.textfield).toHaveValue(`${CHAR_MINUS}1`);
                });

                test('sets -1 on keyboard ArrowDown press', async () => {
                    await inputNumber.textfield.press('ArrowDown');

                    await expect(inputNumber.textfield).toHaveValue(`${CHAR_MINUS}1`);
                });

                test('sets 2 on pointer press and hold', async ({page}) => {
                    const stepUpBox = await inputNumber.stepUp.boundingBox();

                    expect(stepUpBox).not.toBeNull();

                    await page.mouse.move(
                        stepUpBox!.x + stepUpBox!.width / 2,
                        stepUpBox!.y + stepUpBox!.height / 2,
                    );

                    await page.mouse.down();

                    await page.waitForTimeout(350);

                    await page.mouse.up();

                    await expect(inputNumber.textfield).toHaveValue('2');
                });

                test('sets 0 from 2 on pointer press and hold', async ({page}) => {
                    await inputNumber.textfield.fill('2');
                    await expect(inputNumber.textfield).toHaveValue('2');

                    const stepDownBox = await inputNumber.stepDown.boundingBox();

                    expect(stepDownBox).not.toBeNull();

                    await page.mouse.move(
                        stepDownBox!.x + stepDownBox!.width / 2,
                        stepDownBox!.y + stepDownBox!.height / 2,
                    );

                    await page.mouse.down();

                    await page.waitForTimeout(350);

                    await page.mouse.up();

                    await expect(inputNumber.textfield).toHaveValue('0');
                });
            });

            describe('[step]=1 & [disabled]=true', () => {
                beforeEach(async ({page}) => {
                    await tuiGoto(
                        page,
                        `${DemoRoute.InputNumber}/API?step=1&disabled=true`,
                    );

                    await expect(inputNumber.textfield).toBeDisabled();
                    await expect(inputNumber.textfield).toHaveValue('');
                });

                for (const button of ['stepUp', 'stepDown'] as const) {
                    test(`${button} button does not change value on pointer press and hold`, async ({
                        page,
                    }) => {
                        await expect(inputNumber[button]).toBeDisabled();

                        const box = await inputNumber[button].boundingBox();

                        expect(box).not.toBeNull();

                        await page.mouse.move(
                            box!.x + box!.width / 2,
                            box!.y + box!.height / 2,
                        );

                        await page.mouse.down();

                        await page.waitForTimeout(700);

                        await page.mouse.up();

                        await expect(inputNumber.textfield).toHaveValue('');
                    });
                }
            });

            describe('[step]=3', () => {
                beforeEach(async ({page}) => {
                    await tuiGoto(page, `${DemoRoute.InputNumber}/API?step=3`);
                });

                test('Click on increase button x3 times => value is 9', async () => {
                    await inputNumber.stepUp.click();
                    await inputNumber.stepUp.click();
                    await inputNumber.stepUp.click();

                    await expect(inputNumber.textfield).toHaveValue('9');
                });

                test('Click on decrease button x6 times => value is -18', async () => {
                    for (let i = 0; i < 6; i++) {
                        await inputNumber.stepDown.click();
                    }

                    await expect(inputNumber.textfield).toHaveValue(`${CHAR_MINUS}18`);
                });

                test('Click on decrease button x1 & click increase x2 time  => value is 3', async () => {
                    await inputNumber.stepDown.click();
                    await inputNumber.stepUp.click();
                    await inputNumber.stepUp.click();

                    await expect(inputNumber.textfield).toHaveValue('3');
                });
            });

            describe('[step]=0.001 + [tuiNumberFormat]="{precision: 3}"', () => {
                beforeEach(async ({page}) => {
                    await tuiGoto(
                        page,
                        `${DemoRoute.InputNumber}/API?step=0.001&precision=3`,
                    );
                });

                // 0.009 + 0.001 returns 0.009999999999999998 in JS
                test('0.009 + 0.001', async () => {
                    await inputNumber.textfield.fill('0.009');
                    await inputNumber.stepUp.click();

                    await expect(inputNumber.textfield).toHaveValue('0.010');
                });

                // 1.001 + 0.001 returns 1.0019999999999998 in JS
                test('1.001 + 0.001', async ({page}) => {
                    await inputNumber.textfield.fill('1.001');

                    await page.keyboard.press('ArrowUp');

                    await expect(inputNumber.textfield).toHaveValue('1.002');
                });
            });

            describe('[min=0] & [max=0] & [step]=4', () => {
                beforeEach(async ({page}) => {
                    await tuiGoto(
                        page,
                        `${DemoRoute.InputNumber}/API?min=0&max=10&step=4`,
                    );
                });

                test('Maximum limit cannot be violated via steps', async () => {
                    await inputNumber.stepUp.click();
                    await inputNumber.textfield.press('ArrowUp');

                    await expect(inputNumber.textfield).toHaveValue('8');

                    await inputNumber.stepUp.click();

                    await expect(inputNumber.textfield).toHaveValue('10');

                    await expect(inputNumber.stepUp).toBeDisabled();

                    // eslint-disable-next-line playwright/no-force-option
                    await inputNumber.stepUp.click({force: true});
                    await inputNumber.stepUp.press('ArrowUp');

                    await expect(inputNumber.textfield).toHaveValue('10');
                    await expect
                        .soft(inputNumber.host)
                        .toHaveScreenshot('input-number-with-disabled-step-up.png');
                });

                test('Minimum limit cannot be violated via steps', async () => {
                    await inputNumber.stepDown.click();
                    await inputNumber.textfield.press('ArrowDown');

                    await expect(inputNumber.textfield).toHaveValue('0');
                    await expect
                        .soft(inputNumber.host)
                        .toHaveScreenshot('input-number-with-disabled-step-down.png');

                    await inputNumber.textfield.fill('2');
                    await inputNumber.stepDown.click();

                    await expect(inputNumber.textfield).toHaveValue('0');
                    await expect(inputNumber.stepDown).toBeDisabled();
                });
            });

            for (const sizing of ['border-box', 'content-box']) {
                test(`table input stays aligned with step buttons under a ${sizing} reset`, async ({
                    page,
                }) => {
                    await tuiGoto(
                        page,
                        `${DemoRoute.InputNumber}/API?step=1&tuiTextfieldSize=m`,
                    );
                    await page.addStyleTag({content: `* { box-sizing: ${sizing}; }`});
                    await inputNumber.textfield.fill('42');
                    await inputNumber.host.evaluate((host) =>
                        host.setAttribute('data-appearance', 'table'),
                    );

                    const field = await inputNumber.host.boundingBox();
                    const input = await inputNumber.textfield.boundingBox();
                    const button = await inputNumber.stepUp.boundingBox();

                    expect(input?.x).toBe(field?.x);
                    expect(input?.y).toBe(button?.y);
                    expect(input!.x + input!.width).toBeLessThanOrEqual(button!.x);
                });
            }

            describe('different size of the textfield has different size of the step buttons', () => {
                describe('empty textfield', () => {
                    ['s', 'm', 'l'].forEach((size) => {
                        test(`[size]=${size} & empty textfield`, async ({page}) => {
                            await tuiGoto(
                                page,
                                `${DemoRoute.InputNumber}/API?step=1&tuiTextfieldSize=${size}`,
                            );

                            await expect
                                .soft(inputNumber.host)
                                .toHaveScreenshot(
                                    `input-number-with-step-no-value-tuiTextfieldSize=${size}.png`,
                                );
                        });
                    });
                });

                describe('textfield has value', () => {
                    ['s', 'm', 'l'].forEach((size) => {
                        test(`[size]=${size} & empty textfield`, async ({page}) => {
                            await tuiGoto(
                                page,
                                `${DemoRoute.InputNumber}/API?step=1&tuiTextfieldSize=${size}`,
                            );
                            await inputNumber.textfield.fill('42');

                            await expect
                                .soft(inputNumber.host)
                                .toHaveScreenshot(
                                    `input-number-with-step-with-value-tuiTextfieldSize=${size}.png`,
                                );
                        });
                    });
                });
            });

            describe('caret position on step action', () => {
                beforeEach(async ({page}) => {
                    await tuiGoto(page, `${DemoRoute.InputNumber}/API?step=1&postfix=kg`);

                    await expect(inputNumber.textfield).toHaveValue('');
                    await expect(inputNumber.textfield).not.toBeFocused();
                });

                test('Empty unfocused textfield => Click + => Textfield is focused & Caret is placed before postfix', async () => {
                    await inputNumber.stepUp.click();

                    await expect(inputNumber.textfield).toHaveValue('1kg');
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        1,
                    );
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionEnd',
                        1,
                    );
                });

                test('Focused textfield with postfix only => Press ArrowDown => Caret is placed before postfix', async () => {
                    await inputNumber.textfield.focus();
                    await expect(inputNumber.textfield).toHaveValue('kg');
                    await inputNumber.textfield.press('ArrowDown');

                    await expect(inputNumber.textfield).toHaveValue(`${CHAR_MINUS}1kg`);
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        2,
                    );
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionEnd',
                        2,
                    );
                });

                describe('Keeps caret position on step', () => {
                    beforeEach(async () => {
                        await inputNumber.textfield.focus();
                        await inputNumber.textfield.fill('42');

                        await expect(inputNumber.textfield).toHaveValue('42kg');
                        await expect(inputNumber.textfield).toHaveJSProperty(
                            'selectionStart',
                            2,
                        );
                        await expect(inputNumber.textfield).toHaveJSProperty(
                            'selectionEnd',
                            2,
                        );
                        await inputNumber.textfield.press('ArrowLeft');
                        await expect(inputNumber.textfield).toHaveJSProperty(
                            'selectionStart',
                            1,
                        );
                        await expect(inputNumber.textfield).toHaveJSProperty(
                            'selectionEnd',
                            1,
                        );
                    });

                    test('via button', async () => {
                        await inputNumber.stepUp.click();
                        await expect(inputNumber.stepUp).toBeVisible();
                        await expect(inputNumber.stepUp).toContainText('+');
                        await expect(inputNumber.textfield).toHaveValue('43kg');
                        // Caret should be at the end of value but before postfix ("kg")
                        await expect(inputNumber.textfield).toHaveJSProperty(
                            'selectionStart',
                            2,
                        );
                        await expect(inputNumber.textfield).toHaveJSProperty(
                            'selectionEnd',
                            2,
                        );
                    });

                    test('via keyboard arrow', async () => {
                        await inputNumber.textfield.press('ArrowUp');
                        await expect(inputNumber.textfield).toHaveValue('43kg');
                        // Caret should be at the end of value but before postfix ("kg")
                        await expect(inputNumber.textfield).toHaveJSProperty(
                            'selectionStart',
                            2,
                        );
                        await expect(inputNumber.textfield).toHaveJSProperty(
                            'selectionEnd',
                            2,
                        );
                    });
                });
            });
        });

        describe('[quantum] prop', () => {
            describe('[quantum]="10"', () => {
                beforeEach(async ({page}) => {
                    await tuiGoto(
                        page,
                        `${DemoRoute.InputNumber}/API?max=100&&quantum=10&sandboxExpanded=true`,
                    );
                });

                describe('allows to enter number which IS NOT divisible by quantum value', () => {
                    ['3', '5', '7', '9', '11', '14', '19'].forEach((value) => {
                        test(value, async () => {
                            await inputNumber.textfield.fill(value);
                            await expect(inputNumber.textfield).toHaveValue(value);
                        });
                    });
                });

                describe('allows to enter number which IS divisible by quantum value', () => {
                    ['0', '10', '20', '30', '60', '90', '100'].forEach((value) => {
                        test(value, async () => {
                            await inputNumber.textfield.fill(value);
                            await expect(inputNumber.textfield).toHaveValue(value);
                        });
                    });
                });

                describe('rounds invalid number on blur', () => {
                    test('4 => 0', async () => {
                        await inputNumber.textfield.fill('4');
                        await inputNumber.textfield.blur();
                        await expect(inputNumber.textfield).toHaveValue('0');
                    });

                    test('5 => 10', async () => {
                        await inputNumber.textfield.fill('5');
                        await inputNumber.textfield.blur();
                        await expect(inputNumber.textfield).toHaveValue('10');
                    });

                    test('6 => 10', async () => {
                        await inputNumber.textfield.fill('6');
                        await inputNumber.textfield.blur();
                        await expect(inputNumber.textfield).toHaveValue('10');
                    });

                    test('19 => 20', async () => {
                        await inputNumber.textfield.fill('19');
                        await inputNumber.textfield.blur();
                        await expect(inputNumber.textfield).toHaveValue('20');
                    });

                    test('77 => 80', async () => {
                        await inputNumber.textfield.fill('77');
                        await inputNumber.textfield.blur();
                        await expect(inputNumber.textfield).toHaveValue('80');
                    });
                });

                describe('form control always contains only number which IS divisible by quantum value', () => {
                    test('4 => 0', async () => {
                        await inputNumber.textfield.fill('4');
                        await expect(value).toContainText('"value": 0');
                        await inputNumber.textfield.blur();
                        await expect(value).toContainText('"value": 0');
                    });

                    test('5 => 10', async () => {
                        await inputNumber.textfield.fill('5');
                        await expect(value).toContainText('"value": 10');
                        await inputNumber.textfield.blur();
                        await expect(value).toContainText('"value": 10');
                    });

                    test('77 => 80', async () => {
                        await inputNumber.textfield.fill('77');
                        await expect(value).toContainText('"value": 80');
                        await inputNumber.textfield.blur();
                        await expect(value).toContainText('"value": 80');
                    });
                });
            });
        });

        describe('[prefix] & [postfix] props', () => {
            (
                [
                    {prefix: '$', postfix: ''},
                    {prefix: '', postfix: '%'},
                    {prefix: '', postfix: '€'},
                    {prefix: '', postfix: 'kg'},
                    {prefix: '$', postfix: 'kg'},
                    {prefix: '', postfix: 'Even too long postfix changes nothing'},
                    {prefix: 'Enormous prefix is allowed too', postfix: ''},
                    {prefix: '', postfix: 'cm3'},
                ] as const
            ).forEach(({prefix, postfix}) => {
                describe(`[prefix]="${prefix}" & [postfix]="${postfix}"`, () => {
                    beforeEach(async ({page}) => {
                        await tuiGoto(
                            page,
                            `${DemoRoute.InputNumber}/API?prefix=${encodeURIComponent(prefix)}&postfix=${encodeURIComponent(postfix)}&sandboxExpanded=true`,
                        );
                    });

                    test('does not show suffixes for unfocused empty textfield', async () => {
                        await expect(inputNumber.textfield).toHaveValue('');
                    });

                    test('shows suffixes for empty textfield on focus', async () => {
                        await inputNumber.textfield.focus();

                        await expect(inputNumber.textfield).toHaveValue(
                            `${prefix}${postfix}`,
                        );
                    });

                    test('fills an empty unfocused textfield', async () => {
                        await inputNumber.textfield.fill('42');

                        await expect(inputNumber.textfield).toHaveValue(
                            `${prefix}42${postfix}`,
                        );
                        await expect(value).toContainText('"value": 42');
                    });

                    test('fills a textfield after clearing and blurring', async () => {
                        await inputNumber.textfield.fill('42');
                        await inputNumber.textfield.clear();
                        await inputNumber.textfield.blur();

                        await expect(inputNumber.textfield).toHaveValue('');

                        await inputNumber.textfield.fill('42');

                        await expect(inputNumber.textfield).toHaveValue(
                            `${prefix}42${postfix}`,
                        );
                        await expect(value).toContainText('"value": 42');
                    });

                    test('does not shows prefix for READONLY empty textfield on focus', async ({
                        page,
                    }) => {
                        await tuiGoto(
                            page,
                            `${DemoRoute.InputNumber}/API?prefix=${encodeURIComponent(prefix)}&postfix=${encodeURIComponent(postfix)}&readonly=true`,
                        );
                        await inputNumber.textfield.focus();

                        await expect(inputNumber.textfield).toHaveValue('');

                        await inputNumber.textfield.click();

                        await expect(inputNumber.textfield).toHaveValue('');
                    });

                    describe('forbids to erase prefix', () => {
                        test('using Backspace many times', async () => {
                            await inputNumber.textfield.focus();
                            await inputNumber.textfield.press('Backspace');
                            await inputNumber.textfield.press('Backspace');

                            await expect(inputNumber.textfield).toHaveValue(
                                `${prefix}${postfix}`,
                            );

                            await inputNumber.textfield.pressSequentially('42');

                            await expect(inputNumber.textfield).toHaveValue(
                                `${prefix}42${postfix}`,
                            );

                            await inputNumber.textfield.press('Backspace');
                            await inputNumber.textfield.press('Backspace');
                            await inputNumber.textfield.press('Backspace');
                            await inputNumber.textfield.press('Backspace');
                            await inputNumber.textfield.press('Backspace');

                            await expect(inputNumber.textfield).toHaveValue(
                                `${prefix}${postfix}`,
                            );
                        });

                        test('select all + Backspace', async ({page}) => {
                            await inputNumber.textfield.focus();
                            await page.keyboard.press(`${CMD}+A`);
                            await page.keyboard.press('Backspace');

                            await expect(inputNumber.textfield).toHaveValue(
                                `${prefix}${postfix}`,
                            );

                            await inputNumber.textfield.clear();

                            await expect(inputNumber.textfield).toHaveValue(
                                `${prefix}${postfix}`,
                            );

                            await inputNumber.textfield.pressSequentially('42');

                            await expect(inputNumber.textfield).toHaveValue(
                                `${prefix}42${postfix}`,
                            );

                            await page.keyboard.press(`${CMD}+A`);
                            await page.keyboard.press('Backspace');

                            await expect(inputNumber.textfield).toHaveValue(
                                `${prefix}${postfix}`,
                            );
                        });

                        test('select all + Delete', async ({page}) => {
                            await inputNumber.textfield.focus();
                            await page.keyboard.press(`${CMD}+A`);
                            await page.keyboard.press('Delete');

                            await expect(inputNumber.textfield).toHaveValue(
                                `${prefix}${postfix}`,
                            );

                            await inputNumber.textfield.pressSequentially('42');

                            await expect(inputNumber.textfield).toHaveValue(
                                `${prefix}42${postfix}`,
                            );

                            await page.keyboard.press(`${CMD}+A`);
                            await page.keyboard.press('Delete');

                            await expect(inputNumber.textfield).toHaveValue(
                                `${prefix}${postfix}`,
                            );
                        });
                    });

                    test('textfield does not contain any digit (only suffixes) => clear inputNumber.textfield value on blur', async () => {
                        await inputNumber.textfield.focus();

                        await expect(inputNumber.textfield).toHaveValue(
                            `${prefix}${postfix}`,
                        );
                        await expect(inputNumber.textfield).toHaveJSProperty(
                            'selectionStart',
                            prefix.length,
                        );
                        await expect(inputNumber.textfield).toHaveJSProperty(
                            'selectionEnd',
                            prefix.length,
                        );

                        await inputNumber.textfield.blur();

                        await expect(inputNumber.textfield).toHaveValue('');
                    });

                    test('allows to enter huge number', async () => {
                        await inputNumber.textfield.focus();
                        await inputNumber.textfield.pressSequentially('1234567890123456');

                        await expect(inputNumber.textfield).toHaveValue(
                            `${prefix}1 234 567 890 123 456${postfix}`,
                        );
                    });
                });
            });

            describe('non-erasable minus (as [prefix]) for [max] <= 0', () => {
                beforeEach(async ({page}) => {
                    await tuiGoto(
                        page,
                        `${DemoRoute.InputNumber}/API?prefix=${CHAR_MINUS}&max=0`,
                    );
                    await expect(inputNumber.textfield).toHaveValue('');
                });

                test('shows minus sign on focus', async () => {
                    await inputNumber.textfield.focus();
                    await expect(inputNumber.textfield).toHaveValue(CHAR_MINUS);
                });

                test('hides minus sign on blur', async () => {
                    await inputNumber.textfield.focus();
                    await expect(inputNumber.textfield).toHaveValue(CHAR_MINUS);
                    await inputNumber.textfield.blur();
                    await expect(inputNumber.textfield).toHaveValue('');
                });

                test('forbids to enter more minuses', async () => {
                    await inputNumber.textfield.focus();
                    await inputNumber.textfield.pressSequentially(
                        `${CHAR_HYPHEN}${CHAR_MINUS}${CHAR_EN_DASH}${CHAR_EM_DASH}`,
                    );
                    await expect(inputNumber.textfield).toHaveValue(CHAR_MINUS);
                });

                test('allows to enter 123 => Textfield value is -123', async () => {
                    await inputNumber.textfield.focus();
                    await inputNumber.textfield.pressSequentially('123');
                    await expect(inputNumber.textfield).toHaveValue(`${CHAR_MINUS}123`);
                });

                test('Enter 123 and blur', async () => {
                    await inputNumber.textfield.focus();
                    await inputNumber.textfield.pressSequentially('123');
                    await inputNumber.textfield.blur();
                    await expect(inputNumber.textfield).toHaveValue(`${CHAR_MINUS}123`);
                });
            });

            test('[postfix]="cm3" (contains digit) => Enter 0 => Blur', async ({
                page,
            }) => {
                await tuiGoto(page, `${DemoRoute.InputNumber}/API?postfix=cm3`);

                await inputNumber.textfield.focus();
                await inputNumber.textfield.pressSequentially('0');
                await expect(inputNumber.textfield).toHaveValue('0cm3');
                await inputNumber.textfield.blur();
                await expect(inputNumber.textfield).toHaveValue('0cm3');
            });
        });

        describe('[precision] prop', () => {
            test('[precision]=0', async ({page}) => {
                await tuiGoto(page, `${DemoRoute.InputNumber}/API?precision=0`);
                await inputNumber.textfield.focus();
                await inputNumber.textfield.pressSequentially(',.');

                await expect(inputNumber.textfield).toHaveValue('');

                await inputNumber.textfield.pressSequentially('0,.');

                await expect(inputNumber.textfield).toHaveValue('0');
            });

            test('[precision]=2', async ({page}) => {
                await tuiGoto(page, `${DemoRoute.InputNumber}/API?precision=2`);
                await inputNumber.textfield.focus();
                await inputNumber.textfield.pressSequentially(',.');

                await expect(inputNumber.textfield).toHaveValue('0.');

                await inputNumber.textfield.pressSequentially('12345');

                await expect(inputNumber.textfield).toHaveValue('0.12');
            });
        });

        describe('[thousandSeparator] prop', () => {
            test('_', async ({page}) => {
                await tuiGoto(page, `${DemoRoute.InputNumber}/API?thousandSeparator=_`);
                await inputNumber.textfield.focus();
                await inputNumber.textfield.pressSequentially('1234567890');

                await expect(inputNumber.textfield).toHaveValue('1_234_567_890');
            });

            test('.', async ({page}) => {
                await tuiGoto(
                    page,
                    `${DemoRoute.InputNumber}/API?precision=0&thousandSeparator=.`,
                );
                await inputNumber.textfield.focus();
                await inputNumber.textfield.pressSequentially('1234567890');

                await expect(inputNumber.textfield).toHaveValue('1.234.567.890');
            });
        });

        describe('[thousandSeparatorPattern] prop', () => {
            describe('Japanese grouping (by four digits)', () => {
                beforeEach(async ({page}) => {
                    await tuiGoto(
                        page,
                        `${DemoRoute.InputNumber}/API?thousandSeparatorPattern$=1&thousandSeparator=_&sandboxExpanded=true`,
                    );
                });

                test('type 123456789 => 1_2345_6789', async () => {
                    await inputNumber.textfield.pressSequentially('123456789');

                    await expect(inputNumber.textfield).toHaveValue('1_2345_6789');
                    await expect(value).toContainText('"value": 123456789');
                });

                test('does not separate number with four digits', async () => {
                    await inputNumber.textfield.fill('1000');

                    await expect(inputNumber.textfield).toHaveValue('1000');
                });

                test('keeps formatted value on blur', async () => {
                    await inputNumber.textfield.fill('123456789');
                    await inputNumber.textfield.blur();

                    await expect(inputNumber.textfield).toHaveValue('1_2345_6789');
                    await expect(value).toContainText('"value": 123456789');
                });

                test('1_|2345 => Backspace => 1|_2345 (caret navigation)', async ({
                    page,
                }) => {
                    await inputNumber.textfield.fill('12345');
                    await expect(inputNumber.textfield).toHaveValue('1_2345');

                    await page.keyboard.press('Home');
                    await page.keyboard.press('ArrowRight');
                    await page.keyboard.press('ArrowRight');

                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        '1_'.length,
                    );

                    await page.keyboard.press('Backspace');

                    await expect(inputNumber.textfield).toHaveValue('1_2345');
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        '1'.length,
                    );
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionEnd',
                        '1'.length,
                    );
                });

                test('9_9999 => ArrowUp ([step]=1) => 10_0000', async ({page}) => {
                    await tuiGoto(
                        page,
                        `${DemoRoute.InputNumber}/API?thousandSeparatorPattern$=1&thousandSeparator=_&step=1`,
                    );
                    await inputNumber.textfield.fill('99999');
                    await expect(inputNumber.textfield).toHaveValue('9_9999');

                    await inputNumber.textfield.press('ArrowUp');

                    await expect(inputNumber.textfield).toHaveValue('10_0000');
                });
            });

            describe('Indian grouping (the last three digits, then by two)', () => {
                beforeEach(async ({page}) => {
                    await tuiGoto(
                        page,
                        `${DemoRoute.InputNumber}/API?thousandSeparatorPattern$=2&thousandSeparator=_`,
                    );
                });

                test('type 123456789 => 12_34_56_789', async () => {
                    await inputNumber.textfield.pressSequentially('123456789');

                    await expect(inputNumber.textfield).toHaveValue('12_34_56_789');
                });

                test('type 10000000 => 1_00_00_000', async () => {
                    await inputNumber.textfield.pressSequentially('10000000');

                    await expect(inputNumber.textfield).toHaveValue('1_00_00_000');
                });

                test('does not affect decimal part', async ({page}) => {
                    await tuiGoto(
                        page,
                        `${DemoRoute.InputNumber}/API?thousandSeparatorPattern$=2&thousandSeparator=_&precision=5`,
                    );
                    await inputNumber.textfield.pressSequentially('1234567.89123');

                    await expect(inputNumber.textfield).toHaveValue('12_34_567.89123');
                });

                test('allows to enter the whole default [min] value', async () => {
                    await inputNumber.textfield.pressSequentially(
                        String(Number.MIN_SAFE_INTEGER),
                    );

                    await expect(inputNumber.textfield).toHaveValue(
                        `${CHAR_MINUS}9_00_71_99_25_47_40_991`,
                    );
                });
            });
        });

        describe('[decimalSeparator] prop', () => {
            test('.', async ({page}) => {
                await tuiGoto(
                    page,
                    `${DemoRoute.InputNumber}/API?precision=4&decimalSeparator=.`,
                );
                await inputNumber.textfield.focus();
                await inputNumber.textfield.pressSequentially('.1234567890');

                await expect(inputNumber.textfield).toHaveValue('0.1234');

                await inputNumber.textfield.clear();

                await inputNumber.textfield.pressSequentially(',42');

                await expect(inputNumber.textfield).toHaveValue('0.42');
            });
        });

        describe('[decimalMode] prop', () => {
            test('decimalMode=not-zero | 42 => Blur => 42', async ({page}) => {
                await tuiGoto(
                    page,
                    `${DemoRoute.InputNumber}/API?precision=2&decimalMode=not-zero`,
                );

                await inputNumber.textfield.fill('42');

                await expect(inputNumber.textfield).toHaveValue('42');
                await expect(inputNumber.textfield).toHaveJSProperty('selectionStart', 2);
                await expect(inputNumber.textfield).toHaveJSProperty('selectionEnd', 2);
                await expect(inputNumber.textfield).toHaveValue('42');
            });

            test('decimalMode=not-zero | 42.1 => Blur => 42.1', async ({page}) => {
                await tuiGoto(
                    page,
                    `${DemoRoute.InputNumber}/API?precision=2&decimalMode=not-zero`,
                );

                await inputNumber.textfield.fill('42.1');

                await expect(inputNumber.textfield).toHaveValue('42.1');
                await expect(inputNumber.textfield).toHaveJSProperty('selectionStart', 4);
                await expect(inputNumber.textfield).toHaveJSProperty('selectionEnd', 4);

                await inputNumber.textfield.blur();

                await expect(inputNumber.textfield).toHaveValue('42.1');
            });

            test('decimalMode=not-zero | 42.00 => Blur => 42', async ({page}) => {
                await tuiGoto(
                    page,
                    `${DemoRoute.InputNumber}/API?precision=2&decimalMode=not-zero`,
                );

                await inputNumber.textfield.fill('42.00');

                await expect(inputNumber.textfield).toHaveJSProperty(
                    'selectionStart',
                    '42.00'.length,
                );
                await expect(inputNumber.textfield).toHaveJSProperty(
                    'selectionEnd',
                    '42.00'.length,
                );

                await inputNumber.textfield.blur();

                await expect(inputNumber.textfield).toHaveValue('42');
            });

            test('decimalMode=pad | 42.1 => Blur => 42.10', async ({page}) => {
                await tuiGoto(
                    page,
                    `${DemoRoute.InputNumber}/API?precision=2&decimalMode=pad`,
                );

                await inputNumber.textfield.fill('42.1');

                await expect(inputNumber.textfield).toHaveValue('42.1');
                await expect(inputNumber.textfield).toHaveJSProperty(
                    'selectionStart',
                    '42.1'.length,
                );
                await expect(inputNumber.textfield).toHaveJSProperty(
                    'selectionEnd',
                    '42.1'.length,
                );

                await inputNumber.textfield.blur();

                await expect(inputNumber.textfield).toHaveValue('42.10');
            });

            test('decimalMode=always | Enter 42 => 42.00', async ({page}) => {
                await tuiGoto(
                    page,
                    `${DemoRoute.InputNumber}/API?precision=2&decimalMode=always`,
                );
                await inputNumber.textfield.fill('42');

                await expect(inputNumber.textfield).toHaveValue('42.00');
                await expect(inputNumber.textfield).toHaveJSProperty('selectionStart', 2);
                await expect(inputNumber.textfield).toHaveJSProperty('selectionEnd', 2);
            });

            test('decimalMode=always | Enter 42 => Blur => 42.00', async ({page}) => {
                await tuiGoto(
                    page,
                    `${DemoRoute.InputNumber}/API?precision=2&decimalMode=always`,
                );

                await inputNumber.textfield.fill('42');
                await inputNumber.textfield.blur();

                await expect(inputNumber.textfield).toHaveValue('42.00');
            });

            test('decimalMode=always | pressing Space in the middle of value does not delete a digit', async ({
                page,
            }) => {
                await tuiGoto(
                    page,
                    `${DemoRoute.InputNumber}/API?precision=2&decimalMode=always`,
                );

                await inputNumber.textfield.fill('123');
                await page.keyboard.press('ArrowLeft');
                await expect(inputNumber.textfield).toHaveValue('123.00');

                await inputNumber.textfield.blur();
                await expect(inputNumber.textfield).toHaveValue('123.00');

                await inputNumber.textfield.focus();

                await expect(inputNumber.textfield).toHaveJSProperty(
                    'selectionStart',
                    '12'.length,
                );

                await page.keyboard.press('Space');

                await expect(inputNumber.textfield).toHaveValue('123.00');
                await expect(inputNumber.textfield).toHaveJSProperty(
                    'selectionStart',
                    '12'.length,
                );
                await expect(inputNumber.textfield).toHaveJSProperty(
                    'selectionEnd',
                    '12'.length,
                );
            });
        });

        describe('[negativePattern]="minusFirst" with [prefix]="$"', () => {
            beforeEach(async ({page}) => {
                await tuiGoto(
                    page,
                    `${DemoRoute.InputNumber}/API?prefix=$&negativePattern=minusFirst`,
                );
            });

            describe('adds minus before prefix even if caret is placed after prefix', () => {
                test('focus empty input => type "-" => "-$"', async () => {
                    await inputNumber.textfield.focus();

                    await expect(inputNumber.textfield).toHaveValue('$');
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        1,
                    );

                    await inputNumber.textfield.pressSequentially('-');

                    await expect(inputNumber.textfield).toHaveValue('−$');
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        '-$'.length,
                    );
                });

                test('$|100 => type "-" => -$|100 (caret stays before digits)', async ({
                    page,
                }) => {
                    await inputNumber.textfield.pressSequentially('100');

                    await expect(inputNumber.textfield).toHaveValue('$100');

                    await page.keyboard.press(`${CMD}+ArrowLeft`);

                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        1,
                    );

                    await inputNumber.textfield.pressSequentially('-');

                    await expect(inputNumber.textfield).toHaveValue('−$100');
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        '-$'.length,
                    );
                });

                describe('works with pseudo minus signs', () => {
                    [CHAR_MINUS, CHAR_EN_DASH, CHAR_EM_DASH].forEach((minus) => {
                        test(`"${minus}" (unicode ${minus.codePointAt(0)?.toString(16)})`, async () => {
                            await inputNumber.textfield.focus();

                            await expect(inputNumber.textfield).toHaveValue('$');

                            await inputNumber.textfield.pressSequentially(minus);

                            await expect(inputNumber.textfield).toHaveValue('−$');
                            await expect(inputNumber.textfield).toHaveJSProperty(
                                'selectionStart',
                                '-$'.length,
                            );
                        });
                    });
                });
            });

            describe('thousand separators work correctly with leading minus + prefix', () => {
                beforeEach(async ({page}) => {
                    await tuiGoto(
                        page,
                        `${DemoRoute.InputNumber}/API?prefix=$&negativePattern=minusFirst&thousandSeparator=_`,
                    );
                });

                test('type -123456789 => -$123_456_789', async () => {
                    await inputNumber.textfield.pressSequentially('-123456789');

                    await expect(inputNumber.textfield).toHaveValue('−$123_456_789');
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        '-$123_456_789'.length,
                    );
                });

                test('-$123_456_789 => Backspace => -$12_345_678, then Backspace x2 => -$123_456', async () => {
                    await inputNumber.textfield.pressSequentially('-123456789');
                    await expect(inputNumber.textfield).toHaveValue('−$123_456_789');
                    await inputNumber.textfield.press('Backspace');

                    await expect(inputNumber.textfield).toHaveValue('−$12_345_678');
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        '-$12_345_678'.length,
                    );

                    await inputNumber.textfield.press('Backspace');
                    await inputNumber.textfield.press('Backspace');

                    await expect(inputNumber.textfield).toHaveValue('−$123_456');
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        '-$123_456'.length,
                    );
                });

                test('-$|1_234 => Delete => -$|234', async ({page}) => {
                    await inputNumber.textfield.pressSequentially('-1234');

                    await expect(inputNumber.textfield).toHaveValue('−$1_234');

                    for (let i = 0; i < '−$1_234'.length; i++) {
                        await page.keyboard.press('ArrowLeft', {delay: i});
                    }

                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        0,
                    );
                    await page.keyboard.press('ArrowRight');
                    await page.keyboard.press('ArrowRight');
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        '-$'.length,
                    );
                    await inputNumber.textfield.press('Delete');

                    await expect(inputNumber.textfield).toHaveValue('−$234');
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        '-$'.length,
                    );
                });

                test('-$1_2|34 => Backspace => -$1|34', async () => {
                    await inputNumber.textfield.pressSequentially('-1234');

                    await expect(inputNumber.textfield).toHaveValue('−$1_234');

                    await inputNumber.textfield.press('ArrowLeft');
                    await inputNumber.textfield.press('ArrowLeft');
                    await inputNumber.textfield.press('Backspace');

                    await expect(inputNumber.textfield).toHaveValue('−$134');
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        '-$1'.length,
                    );
                });
            });

            describe('decimal handling', () => {
                beforeEach(async ({page}) => {
                    await tuiGoto(
                        page,
                        `${DemoRoute.InputNumber}/API?prefix=$&negativePattern=minusFirst&precision=2&decimalSeparator=.`,
                    );
                });

                test('type "-." => "-$0." then type "42" => "-$0.42"', async () => {
                    await inputNumber.textfield.pressSequentially('-.');

                    await expect(inputNumber.textfield).toHaveValue('−$0.');
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        '-$0.'.length,
                    );

                    await inputNumber.textfield.pressSequentially('42');

                    await expect(inputNumber.textfield).toHaveValue('−$0.42');
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        '-$0.42'.length,
                    );
                });

                test('[precision] is respected: type "-.12345678" => "-$0.12"', async () => {
                    await inputNumber.textfield.pressSequentially('-.12345678');

                    await expect(inputNumber.textfield).toHaveValue('−$0.12');
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        '-$0.12'.length,
                    );
                });
            });

            describe('leading zeroes are removed on blur', () => {
                beforeEach(async ({page}) => {
                    await tuiGoto(
                        page,
                        `${DemoRoute.InputNumber}/API?prefix=$&negativePattern=minusFirst&thousandSeparator=_`,
                    );
                });

                test('type -000005 => blur => -$5', async () => {
                    await inputNumber.textfield.pressSequentially('-000005');

                    await expect(inputNumber.textfield).toHaveValue('−$000_005');

                    await inputNumber.textfield.blur();

                    await expect(inputNumber.textfield).toHaveValue('−$5');
                });
            });

            describe('minus sign is erasable but prefix is non-removable', () => {
                test('Select all + Backspace => everything except non-erasable prefix is removed', async ({
                    page,
                }) => {
                    await inputNumber.textfield.pressSequentially('-123');
                    await page.keyboard.press(`${CMD}+A`);
                    await page.keyboard.press('Backspace');

                    await expect(inputNumber.textfield).toHaveValue('$');
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        '$'.length,
                    );
                });

                test('-$|42 => Backspace => $|42', async ({page}) => {
                    await inputNumber.textfield.pressSequentially('-42');

                    await expect(inputNumber.textfield).toHaveValue('−$42');

                    await page.keyboard.press('ArrowLeft');
                    await page.keyboard.press('ArrowLeft');

                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        '-$'.length,
                    );

                    await inputNumber.textfield.press('Backspace');

                    await expect(inputNumber.textfield).toHaveValue('$42');
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        1,
                    );
                });

                test('$|42 => Backspace x5 => $|42 (prefix is non-removable)', async ({
                    page,
                }) => {
                    await inputNumber.textfield.pressSequentially('42');

                    await expect(inputNumber.textfield).toHaveValue('$42');

                    await page.keyboard.press(`${CMD}+ArrowLeft`);

                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        1,
                    );

                    for (let i = 0; i < 5; i++) {
                        await inputNumber.textfield.press('Backspace');
                    }

                    await expect(inputNumber.textfield).toHaveValue('$42');
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        1,
                    );
                });

                test('$| => Backspace x5 => $| (empty input with prefix is stable)', async () => {
                    await inputNumber.textfield.focus();

                    await expect(inputNumber.textfield).toHaveValue('$');
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        1,
                    );

                    for (let i = 0; i < 5; i++) {
                        await inputNumber.textfield.press('Backspace');
                    }

                    await expect(inputNumber.textfield).toHaveValue('$');
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        1,
                    );
                });

                test('-$| => Backspace => $|', async () => {
                    await inputNumber.textfield.focus();
                    await inputNumber.textfield.pressSequentially('-');

                    await expect(inputNumber.textfield).toHaveValue('−$');
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        '-$'.length,
                    );

                    await inputNumber.textfield.press('Backspace');

                    await expect(inputNumber.textfield).toHaveValue('$');
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        1,
                    );
                });
            });

            test('-$42 => ArrowLeft x3 => allows to put caret before prefix (e.g. user wants to erase minus)', async ({
                page,
            }) => {
                await inputNumber.textfield.pressSequentially('-42');

                await expect(inputNumber.textfield).toHaveValue('−$42');

                await page.keyboard.press('ArrowLeft');
                await page.keyboard.press('ArrowLeft');
                await page.keyboard.press('ArrowLeft');

                await expect(inputNumber.textfield).toHaveJSProperty('selectionStart', 1);
            });
        });

        describe('Caret navigation', () => {
            describe('if user tries to erase padded decimal zeroes (decimalMode="always"), mask triggers caret navigation', () => {
                beforeEach(async ({page}) => {
                    await tuiGoto(
                        page,
                        `${DemoRoute.InputNumber}/API?decimalMode=always&precision=2`,
                    );

                    await inputNumber.textfield.clear();
                    await inputNumber.textfield.fill('105.00');
                });

                test('105.00| => Backspace => 105.0|0', async ({page}) => {
                    await page.keyboard.press('Backspace');

                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        '105.0'.length,
                    );
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionEnd',
                        '105.0'.length,
                    );
                    await expect(inputNumber.textfield).toHaveValue('105.00');
                });

                test('105.0|0 => Backspace => 105.|00', async ({page}) => {
                    await page.keyboard.press('ArrowLeft');
                    await page.keyboard.press('Backspace');

                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        '105.'.length,
                    );
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionEnd',
                        '105.'.length,
                    );
                    await expect(inputNumber.textfield).toHaveValue('105.00');
                });

                test('105.|00 => Backspace => 105|.00', async ({page}) => {
                    await page.keyboard.press('ArrowLeft');
                    await page.keyboard.press('ArrowLeft');
                    await page.keyboard.press('Backspace');

                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        '105'.length,
                    );
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionEnd',
                        '105'.length,
                    );
                    await expect(inputNumber.textfield).toHaveValue('105.00');
                });

                test('105.|00 => Delete => 105.0|0', async ({page}) => {
                    await page.keyboard.press('ArrowLeft');
                    await page.keyboard.press('ArrowLeft');
                    await page.keyboard.press('Delete');

                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        '105.0'.length,
                    );
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionEnd',
                        '105.0'.length,
                    );
                    await expect(inputNumber.textfield).toHaveValue('105.00');
                });
            });

            describe('if user tries to erase thousand separator, mask triggers caret navigation', () => {
                beforeEach(async ({page}) => {
                    await tuiGoto(
                        page,
                        `${DemoRoute.InputNumber}/API?decimalMode=not-zero`,
                    );

                    await inputNumber.textfield.fill('1000');
                });

                test('1| 000 => Delete => 1 |000', async ({page}) => {
                    const {length} = await inputNumber.textfield.inputValue();

                    for (let i = 0; i < length; i++) {
                        await page.keyboard.press('ArrowLeft');
                    }

                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        0,
                    );
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionEnd',
                        0,
                    );

                    await page.keyboard.press('ArrowRight');
                    await page.keyboard.press('Delete');

                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        '1 '.length,
                    );
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionEnd',
                        '1 '.length,
                    );
                    await expect(inputNumber.textfield).toHaveValue('1 000');
                });

                test('1 |000 => Backspace => 1| 000', async ({page}) => {
                    const {length} = await inputNumber.textfield.inputValue();

                    for (let i = 0; i < length; i++) {
                        await page.keyboard.press('ArrowLeft');
                    }

                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        0,
                    );
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionEnd',
                        0,
                    );

                    await page.keyboard.press('ArrowRight');
                    await page.keyboard.press('ArrowRight');
                    await page.keyboard.press('Backspace');

                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionStart',
                        '1'.length,
                    );
                    await expect(inputNumber.textfield).toHaveJSProperty(
                        'selectionEnd',
                        '1'.length,
                    );
                    await expect(inputNumber.textfield).toHaveValue('1 000');
                });
            });
        });

        describe('[tuiTextfieldSize] prop', () => {
            test.use({viewport: {width: 300, height: 500}});

            ['s', 'm', 'l'].forEach((size) => {
                test(`Empty textfield | ${size}`, async ({page}) => {
                    await tuiGoto(
                        page,
                        `${DemoRoute.InputNumber}/API?tuiTextfieldSize=${size}`,
                    );

                    await expect(inputNumber.textfield).toHaveValue('');
                    await expect
                        .soft(example)
                        .toHaveScreenshot(
                            `input-number-unfocused-empty-size-${size}.png`,
                        );

                    await inputNumber.textfield.focus();

                    await expect
                        .soft(example)
                        .toHaveScreenshot(`input-number-focused-empty-size-${size}.png`);
                });

                test(`Textfield has value | ${size}`, async ({page}) => {
                    await tuiGoto(
                        page,
                        `${DemoRoute.InputNumber}/API?precision=2&tuiTextfieldSize=${size}`,
                    );

                    await inputNumber.textfield.fill('12.34');

                    await expect(inputNumber.textfield).toHaveValue('12.34');
                    await expect
                        .soft(example)
                        .toHaveScreenshot(
                            `input-number-focused-with-value-size-${size}.png`,
                        );

                    await inputNumber.textfield.blur();

                    await expect
                        .soft(example)
                        .toHaveScreenshot(
                            `input-number-unfocused-with-value-size-${size}.png`,
                        );
                });
            });
        });

        test('does not mutate already valid too large number on blur', async ({page}) => {
            await tuiGoto(
                page,
                `${DemoRoute.InputNumber}/API?thousandSeparator=_&precision=2`,
            );
            await inputNumber.textfield.focus();
            await inputNumber.textfield.clear();
            await inputNumber.textfield.pressSequentially('123456789012345.6789');

            await expect(inputNumber.textfield).toHaveValue('123_456_789_012_345.67');

            await inputNumber.textfield.blur();

            await expect(inputNumber.textfield).toHaveValue('123_456_789_012_345.67');
        });

        test('updates control value on minus insertion', async ({page}) => {
            await tuiGoto(page, `${DemoRoute.InputNumber}/API?sandboxExpanded=true`);

            await inputNumber.textfield.focus();
            await inputNumber.textfield.pressSequentially('42');
            await expect(inputNumber.textfield).toHaveValue('42');
            await expect(value).toContainText('"value": 42');

            await inputNumber.textfield.press('ArrowLeft');
            await inputNumber.textfield.press('ArrowLeft');
            await expect(inputNumber.textfield).toHaveJSProperty('selectionStart', 0);
            await expect(inputNumber.textfield).toHaveJSProperty('selectionEnd', 0);

            await inputNumber.textfield.pressSequentially('-');
            await expect(inputNumber.textfield).toHaveValue(`${CHAR_MINUS}42`);
            await expect(value).toContainText('"value": -42');

            await inputNumber.textfield.blur();
            await expect(inputNumber.textfield).toHaveValue(`${CHAR_MINUS}42`);
            await expect(value).toContainText('"value": -42');
        });

        test('updates control value on decimal separator insertion', async ({page}) => {
            await tuiGoto(
                page,
                `${DemoRoute.InputNumber}/API?precision=2&sandboxExpanded=true`,
            );

            await inputNumber.textfield.focus();
            await inputNumber.textfield.pressSequentially('123');
            await expect(inputNumber.textfield).toHaveValue('123');
            await expect(value).toContainText('"value": 123');

            await inputNumber.textfield.press('ArrowLeft');
            await expect(inputNumber.textfield).toHaveJSProperty('selectionStart', 2);
            await expect(inputNumber.textfield).toHaveJSProperty('selectionEnd', 2);

            await inputNumber.textfield.pressSequentially('.');
            await expect(inputNumber.textfield).toHaveValue('12.3');
            await expect(value).toContainText('"value": 12.3');

            await inputNumber.textfield.blur();
            await expect(inputNumber.textfield).toHaveValue('12.30');
            await expect(value).toContainText('"value": 12.3');
        });
    });

    test('floats the label for a NaN form value', async ({page}) => {
        await tuiGoto(page, DemoRoute.InputNumber);

        const example = new TuiDocumentationPagePO(page).getExample('#value-transformer');
        const textfield = example.locator('tui-textfield');
        const input = example.locator('input[tuiInputNumber]');
        const label = example.locator('label[tuiLabel]');
        const value = example.locator('p code');

        await expect(input).toHaveValue('');
        await expect(value).toHaveText('NaN');
        await expect(textfield).toHaveClass(/_filled/);
        await expect(label).toHaveCSS('transform', /matrix\(1, 0, 0, 1, 0, -/);

        const labelSize = await label.evaluate((el) => getComputedStyle(el).fontSize);
        const inputSize = await textfield.evaluate((el) => getComputedStyle(el).fontSize);

        expect(Number.parseFloat(labelSize)).toBeLessThan(Number.parseFloat(inputSize));

        await input.fill('42');
        await input.blur();

        await expect(value).toHaveText('42');
        await expect(textfield).not.toHaveClass(/_filled/);
        await expect(label).toHaveCSS('transform', /matrix\(1, 0, 0, 1, 0, -/);
        await expect(label).toHaveCSS('font-size', labelSize);

        await input.clear();
        await input.blur();

        await expect(input).toHaveValue('');
        await expect(value).toHaveText('NaN');
        await expect(textfield).toHaveClass(/_filled/);
        await expect(label).toHaveCSS('transform', /matrix\(1, 0, 0, 1, 0, -/);
        await expect(label).toHaveCSS('font-size', labelSize);
    });

    test('fills the currency example after clearing and blurring', async ({page}) => {
        await tuiGoto(page, DemoRoute.InputNumber);

        const textfield = new TuiDocumentationPagePO(page)
            .getExample('#fluid-typography')
            .locator('input[tuiInputNumber]');

        await textfield.clear();
        await textfield.blur();

        await expect(textfield).toHaveValue('');

        await textfield.fill('42');

        await expect(textfield).toHaveValue('42 €');
    });
});
