import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, test} from '@playwright/test';

test.describe('Textarea', () => {
    test.use({viewport: {width: 400, height: 500}});

    for (const [size, scale, fontSize] of [
        ['m', '1', '14px'],
        ['m', '0.875', '16px'],
        ['s', '0.875', '16px'],
    ] as const) {
        test(`textarea keeps its highlight layer in sync while scrolling (size ${size}, scale ${scale})`, async ({
            page,
        }) => {
            await tuiGoto(page, `${DemoRoute.Textarea}/API?tuiTextfieldSize=${size}`);
            const {demo} = new TuiDocumentationPagePO(page);
            const field = demo.locator('tui-textfield');
            const textarea = demo.locator('textarea[tuiTextarea]');
            const content = demo.locator('tui-textarea-content');
            const ghost = content.locator('.t-ghost');

            await textarea.fill(
                'The quick brown fox jumps over the lazy dog.\n'.repeat(30),
            );

            const height = await field.evaluate(
                (element: HTMLElement) => element.offsetHeight,
            );

            await field.evaluate(
                (element, value) => element.style.setProperty('--t-input-scale', value),
                scale,
            );
            await expect(textarea).toHaveCSS('scale', scale);
            await expect(textarea).toHaveCSS('font-size', fontSize);
            await expect(content).toHaveCSS('font-size', fontSize);
            await textarea.evaluate((element) => element.scrollTo({top: 0}));
            await expect(content).toHaveJSProperty('scrollTop', 0);

            const top = await ghost.evaluate(
                (element) => element.getBoundingClientRect().top,
            );

            await textarea.evaluate((element) => element.scrollTo({top: 160}));
            await expect
                .poll(async () =>
                    ghost.evaluate((element) => element.getBoundingClientRect().top),
                )
                .toBeCloseTo(top - 160 * Number(scale), 0);
            await expect(field).toHaveJSProperty('offsetHeight', height);
        });
    }

    test('line break text', async ({page, browserName}) => {
        test.skip(browserName !== 'chromium', 'Font flaky');

        await tuiGoto(page, `${DemoRoute.Textarea}/API`);
        const {demo} = new TuiDocumentationPagePO(page);
        const textarea = demo.locator('textarea[tuiTextarea]');

        await textarea.fill('1\n2\n3\n4');

        await expect.soft(textarea).toHaveScreenshot('textarea-line-break.png');

        await page.getByRole('row', {name: 'disabled'}).locator('input').click();

        await expect.soft(textarea).toHaveScreenshot('textarea-line-break-disabled.png');
    });

    test('does not have excessive end padding without content', async ({page}) => {
        await tuiGoto(page, `${DemoRoute.Textarea}/API`);
        const {demo} = new TuiDocumentationPagePO(page);
        const textarea = demo.locator('textarea[tuiTextarea]');
        const label = demo.locator('label[tuiLabel]');
        const padding = await textarea.evaluate((element) => {
            const {paddingInlineEnd, paddingInlineStart} = getComputedStyle(element);

            return {
                end: Number.parseFloat(paddingInlineEnd),
                start: Number.parseFloat(paddingInlineStart),
            };
        });

        await expect(label).toBeVisible();
        expect(Math.abs(padding.end - padding.start)).toBeLessThanOrEqual(2);
    });

    test('required textarea is not invalid before touched', async ({page}) => {
        await tuiGoto(page, DemoRoute.Textarea);
        const example = new TuiDocumentationPagePO(page).getExample('#icons');
        const textarea = example.locator('[tuiTextarea]');

        await expect.soft(example).toHaveScreenshot('required-textarea-untouched.png');
        await textarea.click({button: 'middle'});
        await textarea.fill('123');
        await textarea.clear();
        await textarea.blur();
        await expect.soft(example).toHaveScreenshot('required-textarea-touched.png');
    });

    ['m', 'l'].forEach((size) => {
        test(`size of ${size}`, async ({page}) => {
            await tuiGoto(page, `${DemoRoute.Textarea}/API?tuiTextfieldSize=${size}`);
            const {demo} = new TuiDocumentationPagePO(page);

            await expect
                .soft(demo)
                .toHaveScreenshot(`textarea-tuiTextfieldSize-${size}.png`);
        });
    });

    ['m', 'l'].forEach((size) => {
        test(`stays intact with a global border-box reset (size ${size})`, async ({
            page,
        }) => {
            await tuiGoto(page, `${DemoRoute.Textarea}/API?tuiTextfieldSize=${size}`);

            await page.addStyleTag({content: '* { box-sizing: border-box; }'});

            const {demo} = new TuiDocumentationPagePO(page);
            const textarea = demo.locator('textarea[tuiTextarea]');

            await textarea.fill('1\n2\n3\n4');

            await expect.soft(demo).toHaveScreenshot(`textarea-border-box-${size}.png`);
        });
    });

    test('overscroll-behavior', async ({page}) => {
        await tuiGoto(page, DemoRoute.Textarea);

        const basicTextarea = new TuiDocumentationPagePO(page)
            .getExample('#basic')
            .locator('textarea[tuiTextarea]')
            .first();

        const limitTextarea = new TuiDocumentationPagePO(page)
            .getExample('#limit')
            .locator('textarea[tuiTextarea]');

        await expect(basicTextarea).not.toHaveCSS('overscroll-behavior', 'none');
        await expect(limitTextarea).toHaveCSS('overscroll-behavior', 'none');
    });

    test('minRows and maxRows set the textarea height limits', async ({page}) => {
        await tuiGoto(page, `${DemoRoute.Textarea}/API?minRows=2&maxRows=4`);
        const {demo} = new TuiDocumentationPagePO(page);
        const content = demo.locator('tui-textarea-content');

        expect(
            await content.evaluate((element) => [
                element.style.minHeight,
                element.style.maxHeight,
            ]),
        ).toEqual(['2.5em', '5em']);
        await expect.soft(demo).toHaveScreenshot('textarea-min-max-rows.png');
    });

    test('legacy min and max still set the textarea height limits', async ({page}) => {
        await tuiGoto(page, DemoRoute.Textarea);
        const example = new TuiDocumentationPagePO(page).getExample('#icons');
        const content = example.locator('tui-textarea-content');

        expect(
            await content.evaluate((element) => [
                element.style.minHeight,
                element.style.maxHeight,
            ]),
        ).toEqual(['5em', '5em']);
        await expect.soft(example).toHaveScreenshot('textarea-legacy-min-max-rows.png');
    });
});
