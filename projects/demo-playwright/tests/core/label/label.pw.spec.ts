import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, test} from '@playwright/test';

test.describe('TuiLabel', () => {
    test.beforeEach(async ({page}) => {
        await tuiGoto(page, DemoRoute.Label);
    });

    for (const dir of ['ltr', 'rtl']) {
        test(`keeps the switch spacing in both directions (${dir})`, async ({page}) => {
            const labels = new TuiDocumentationPagePO(page)
                .getExample('#reverse')
                .locator('label');

            for (const [label, expectedGap] of [
                [labels.first(), 12],
                [labels.last(), 8],
            ] as const) {
                const gap = await label.evaluate((element, direction) => {
                    const control = element.querySelector('input')!;
                    const text = element.querySelector('span, small')!;

                    element.setAttribute('dir', direction);

                    const inputRect = control.getBoundingClientRect();
                    const textRect = text.getBoundingClientRect();

                    return direction === 'rtl'
                        ? textRect.left - inputRect.right
                        : inputRect.left - textRect.right;
                }, dir);

                expect(gap).toBe(expectedGap);
            }
        });
    }

    test('aligns the Newsletter checkbox with the start of its label', async ({page}) => {
        await tuiGoto(page, DemoRoute.Form);

        const label = new TuiDocumentationPagePO(page)
            .getExample('#grouped')
            .locator('label')
            .filter({hasText: 'Newsletter'});

        await expect
            .poll(async () =>
                label.evaluate(
                    (element) =>
                        element.querySelector('input')!.getBoundingClientRect().left -
                        element.getBoundingClientRect().left,
                ),
            )
            .toBe(0);
    });

    test('keeps the gap between text and a link in a regular label', async ({page}) => {
        const label = new TuiDocumentationPagePO(page)
            .getExample('#basic')
            .locator('label')
            .first();

        const gap = await label.evaluate((element) => {
            const control = element.querySelector('input')!;
            const text = document.createTextNode('Accept');
            const link = document.createElement('a');

            link.href = '#terms';
            link.textContent = 'terms';
            element.replaceChildren(control, text, link);

            const range = document.createRange();

            range.selectNode(text);

            return (
                link.getBoundingClientRect().left - range.getBoundingClientRect().right
            );
        });

        expect(gap).toBe(4);
    });
});
