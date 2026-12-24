import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto} from '@demo-playwright/utils';
import {expect, test} from '@playwright/test';

test.describe('Carousel', () => {
    test.use({viewport: {width: 500, height: 400}});

    test('buttons work', async ({page}) => {
        await tuiGoto(page, DemoRoute.Carousel);

        const example = new TuiDocumentationPagePO(page).getExample('#basic');
        const prev = example.locator('button').first();
        const next = example.locator('button').last();

        await next.click();
        await expect.soft(example).toHaveScreenshot('01-carousel-next.png');

        await prev.click();
        await expect.soft(example).toHaveScreenshot('01-carousel-prev.png');
    });

    test('keeps carousel and page scrolling on separate axes', async ({
        browserName,
        page,
    }) => {
        test.skip(browserName !== 'chromium', 'Chromium scroll snap regression check');
        await tuiGoto(page, DemoRoute.Carousel);

        const example = new TuiDocumentationPagePO(page).getExample('#basic');
        const carousel = example.locator('tui-carousel');
        const previous = example.getByRole('button', {name: 'Previous'});
        const readPageScroll = async (): Promise<number> =>
            page.evaluate(() => window.scrollY);

        const readSlideScroll = async (): Promise<number> =>
            carousel.evaluate(({scrollLeft}) => scrollLeft);

        await carousel.hover();
        await expect(previous).toBeDisabled();

        const initialPageScroll = await readPageScroll();
        const slideWidth = await carousel.evaluate(({clientWidth}) => clientWidth);

        expect(slideWidth).toBeGreaterThan(0);
        await page.mouse.wheel(Math.round(slideWidth * 0.7), 0);

        await expect
            .poll(readSlideScroll, {message: 'Carousel should snap to the next slide'})
            .toBeCloseTo(slideWidth, 0);
        await expect(previous).toBeEnabled();
        expect(await readPageScroll()).toBe(initialPageScroll);

        const slideScroll = await readSlideScroll();

        await page.mouse.wheel(0, 100);

        await expect.poll(readPageScroll).toBeGreaterThan(initialPageScroll);
        expect(await readSlideScroll()).toBe(slideScroll);
    });

    [
        {parent: 'ltr', local: 'rtl'},
        {parent: 'rtl', local: 'ltr'},
        {parent: 'rtl', local: null},
    ].forEach(({parent, local}) => {
        test(`buttons work with ${local ?? 'inherited'} direction inside ${parent} parent`, async ({
            page,
        }) => {
            await tuiGoto(page, DemoRoute.Carousel);

            const example = new TuiDocumentationPagePO(page).getExample('#basic');
            const carousel = example.locator('tui-carousel');
            const prev = example.locator('button').first();
            const next = example.locator('button').last();

            await carousel.evaluate(
                (element, {parent, local}) => {
                    element.parentElement?.setAttribute('dir', parent);

                    if (local) {
                        element.setAttribute('dir', local);
                    }
                },
                {parent, local},
            );

            await expect(carousel).toHaveCSS('direction', local ?? parent);
            await expect(prev).toBeDisabled();

            await next.click();
            await expect(carousel.locator('.t-item').nth(1)).toHaveText('1');

            await prev.click();
            await expect(prev).toBeDisabled();
        });
    });
});
