import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, type Locator, test} from '@playwright/test';

test.describe('Preview', () => {
    test.describe('Examples', () => {
        test.use({viewport: {width: 500, height: 500}});

        let documentationPage!: TuiDocumentationPagePO;

        test.beforeEach(async ({page}) => {
            await tuiGoto(page, DemoRoute.Preview);
            documentationPage = new TuiDocumentationPagePO(page);
        });

        test('Preview can be zoomed via wheel scroll', async ({page}) => {
            const example = documentationPage.getExample('#full-preview');
            const preview = page.locator('tui-preview');

            await example.getByRole('button').click();

            await expect(preview).toBeAttached();

            const content = preview.locator('.t-wrapper');
            const zoomHint = page.locator('tui-hint').filter({hasText: '%'});
            const getScale = async (): Promise<number> => {
                const [, scale] =
                    /scale\(([\d.]+)\)/.exec(
                        (await content.getAttribute('style')) ?? '',
                    ) ?? [];

                return Number(scale ?? 0);
            };

            // the image is inserted through a portal and resets the zoom on arrival,
            // so it has to be loaded before the wheel is scrolled
            await expect
                .poll(async () =>
                    preview
                        .locator('img')
                        .evaluateAll((images: HTMLImageElement[]) =>
                            images.length
                                ? images.every(
                                      (image) => image.complete && image.naturalWidth > 0,
                                  )
                                : false,
                        ),
                )
                .toBe(true);

            const scaleBefore = await getScale();

            await preview.click(); // requires for mouse wheel
            await page.mouse.wheel(0, -50);

            await expect(zoomHint).toBeVisible();
            await expect.poll(getScale).toBeGreaterThan(scaleBefore);
            // the zoom percentage hint hides itself one second after the last change
            await expect(zoomHint).toBeHidden();

            await expect.soft(preview).toHaveScreenshot('01-preview-zoom-by-wheel.png');
        });

        test('No preview available', async ({page}) => {
            const example = documentationPage.getExample(
                '#with-loading-and-unavailable-image',
            );

            const preview = page.locator('tui-preview');

            await example.getByRole('button').click();

            await expect(preview).toBeAttached();

            await documentationPage.hideContent();

            await expect.soft(preview).toHaveScreenshot('02-preview-unavailable.png');
        });

        test('Header stays out of side safe areas', async ({page, browserName}) => {
            test.skip(browserName !== 'chromium', 'Safe area is emulated through CDP');

            const cdp = await page.context().newCDPSession(page);
            const header = page.locator('tui-preview > header');

            await documentationPage
                .getExample('#full-preview')
                .getByRole('button')
                .click();

            for (const {viewport, insets} of [
                {viewport: {width: 466, height: 678}, insets: {right: 84}},
                {viewport: {width: 678, height: 466}, insets: {left: 84}},
            ]) {
                await page.setViewportSize(viewport);
                await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets});
                await expect
                    .poll(async () => getSafeAreaGap(header, insets), {
                        message: JSON.stringify(insets),
                    })
                    .toBeGreaterThanOrEqual(0);
            }
        });
    });
});

async function getSafeAreaGap(
    element: Locator,
    {left = 0, right = 0}: {left?: number; right?: number},
): Promise<number> {
    return element.evaluate(
        (node, safeArea) => {
            const {paddingLeft, paddingRight} = getComputedStyle(node);
            const rect = node.getBoundingClientRect();

            return Math.min(
                rect.left + Number.parseFloat(paddingLeft) - safeArea.left,
                innerWidth -
                    safeArea.right -
                    rect.right +
                    Number.parseFloat(paddingRight),
            );
        },
        {left, right},
    );
}
