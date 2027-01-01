import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, test} from '@playwright/test';

test.describe('Button', () => {
    test('scales text and icons when the system font size changes', async ({page}) => {
        await tuiGoto(page, DemoRoute.Button);

        const example = new TuiDocumentationPagePO(page).getExample('#icons');
        const button = example.getByRole('button', {name: 'Users'});
        const icon = button.locator('tui-icon');
        const iconButton = example.getByRole('button', {name: 'Favorite'});
        const fontProbe = page
            .frameLocator('body > iframe:not([src])')
            .locator('html:has(meta[name="text-scale"][content="scale"]) > body');

        // Change the font watcher's measurement so its ResizeObserver still drives scaling.
        for (const {size, fontSize, iconWidth, iconZoom} of [
            {size: 17, fontSize: '16px', iconWidth: 24, iconZoom: '1'},
            {size: 27, fontSize: '26px', iconWidth: 24, iconZoom: '1'},
            {size: 28, fontSize: '27px', iconWidth: 30, iconZoom: '1.25'},
            {size: 17, fontSize: '16px', iconWidth: 24, iconZoom: '1'},
        ]) {
            await test.step(`System font probe measures ${size}px`, async () => {
                await fontProbe.evaluate((element, size) => {
                    element.style.fontSize = `${size}px`;
                }, size);

                await expect(button).toHaveCSS('font-size', fontSize);
                await expect
                    .poll(async () =>
                        icon.evaluate((element) => element.getBoundingClientRect().width),
                    )
                    .toBe(iconWidth);
                await expect
                    .poll(async () =>
                        iconButton.evaluate(
                            (element) => getComputedStyle(element, '::before').zoom,
                        ),
                    )
                    .toBe(iconZoom);
            });
        }
    });

    test('darkMode=true + appearance=icon + hovered state', async ({page}) => {
        await tuiGoto(
            page,
            `${DemoRoute.Button}/API?darkMode=true&appearance=icon&iconStart=@tui.eye-off`,
        );
        const {demo} = new TuiDocumentationPagePO(page);

        await expect(demo).toBeVisible();

        const button = demo.locator('[tuiButton]');

        await button.hover();

        await expect
            .soft(button)
            .toHaveScreenshot(
                '01-[darkMode=true]-[appearance=icon]-[data-state=hovered].png',
            );
    });

    test('hover state', async ({page}) => {
        await tuiGoto(page, `${DemoRoute.Button}/API`);

        const {demo} = new TuiDocumentationPagePO(page);
        const button = demo.locator('[tuiButton]');

        await button.hover();
        await expect.soft(button).toHaveScreenshot('button-hover.png');
    });

    test('active state', async ({page}) => {
        await tuiGoto(page, `${DemoRoute.Button}/API`);

        const {demo} = new TuiDocumentationPagePO(page);
        const button = demo.locator('[tuiButton]');

        const {x, y, width, height} = (await button.boundingBox()) ?? {
            x: 0,
            y: 0,
            width: 0,
            height: 0,
        };

        await page.mouse.move(x + width / 2, y + height / 2);
        await page.mouse.down();

        await expect.soft(button).toHaveScreenshot('button-active.png');
    });
});
