import {DemoRoute} from '@demo/routes';
import {TuiDocumentationPagePO, tuiGoto} from '@demo-playwright/utils';
import {devices, expect, type Locator, type Page, test} from '@playwright/test';

test.describe('MobileCalendar', () => {
    test.use({viewport: {width: 400, height: 812}});

    test('works', async ({page}) => {
        await tuiGoto(page, DemoRoute.MobileCalendar);
        const example = new TuiDocumentationPagePO(page).getExample('#custom-dropdown');

        await example.locator('button:has-text("Choose a date")').click();

        await page.waitForTimeout(100);

        await expect.soft(page).toHaveScreenshot('01-mobile-calendar.png');
    });

    test('check disabled state', async ({page}) => {
        await tuiGoto(page, `${DemoRoute.MobileCalendar}/API?max$=1`);
        const {demo} = new TuiDocumentationPagePO(page);

        await expect.soft(demo).toHaveScreenshot('02-mobile-calendar-disabled.png');
    });

    test('check enabled state', async ({page}) => {
        await tuiGoto(page, `${DemoRoute.MobileCalendar}/API?max$=0`);
        const {demo} = new TuiDocumentationPagePO(page);

        await expect.soft(demo).toHaveScreenshot('03-mobile-calendar-enabled.png');
    });

    test.describe('iOS layout', () => {
        test.use({userAgent: devices['iPhone 15'].userAgent});

        test('snaps to the month heading when the week starts on Sunday', async ({
            page,
        }) => {
            await page.clock.install({time: new Date(2027, 7, 1)});
            await tuiGoto(page, DemoRoute.MobileCalendar, {
                date: null,
                language: 'english',
            });

            const example = new TuiDocumentationPagePO(page).getExample('#localization');
            const calendar = example.locator('tui-mobile-calendar._ios._initialized');
            const viewport = calendar.locator('.t-months');
            const monthOffset = async (month: string): Promise<number> =>
                viewport
                    .getByRole('heading', {name: month, exact: true})
                    .evaluate(
                        (el) =>
                            el.getBoundingClientRect().top -
                            el
                                .closest('cdk-virtual-scroll-viewport')!
                                .getBoundingClientRect().top,
                    );

            await expect(calendar.locator('.t-day').first()).toHaveText('Sun');
            await expect(
                viewport
                    .locator('.t-month-wrapper')
                    .filter({
                        has: page.getByRole('heading', {name: 'August', exact: true}),
                    })
                    .locator('.t-cell_today'),
            ).toHaveCount(1);
            await expect.poll(async () => monthOffset('August')).toBeCloseTo(10, 0);

            await viewport.evaluate((el) => {
                el.dispatchEvent(new Event('touchstart'));
                el.scrollTop += 200;
                el.dispatchEvent(new Event('touchend'));
            });

            await expect.poll(async () => monthOffset('September')).toBeCloseTo(10, 0);
        });
    });

    test.describe('with side safe area', () => {
        test.use({
            userAgent: devices['iPhone 15'].userAgent,
            viewport: {width: 678, height: 466},
        });

        test.beforeEach(async ({page, browserName}) => {
            test.skip(browserName !== 'chromium', 'Safe area is emulated through CDP');

            const cdp = await page.context().newCDPSession(page);

            await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets: {left: 84}});
            await tuiGoto(page, DemoRoute.MobileCalendar);
        });

        test('keeps content out of the safe area', async ({page}) => {
            const cdp = await page.context().newCDPSession(page);
            const calendar = await openFullscreen(page);

            const content = [
                calendar.locator('.t-header'),
                calendar.locator('.t-week'),
                calendar.locator('.t-calendar').first(),
            ];

            for (const {viewport, insets} of [
                {viewport: {width: 678, height: 466}, insets: {left: 84}},
                {viewport: {width: 466, height: 678}, insets: {right: 84}},
            ]) {
                await page.setViewportSize(viewport);
                await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets});
                await expect
                    .poll(
                        async () =>
                            Promise.all(
                                content.map(async (element) =>
                                    getSafeAreaOverlap(element, insets),
                                ),
                            ),
                        {message: JSON.stringify(insets)},
                    )
                    .toEqual([0, 0, 0]);
            }
        });

        test('fits days between the safe areas with a large font', async ({page}) => {
            const cdp = await page.context().newCDPSession(page);
            const insets = {right: 84};

            await page.setViewportSize({width: 466, height: 678});
            await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets});
            await page.addStyleTag({content: 'html { font-size: 20px }'});

            const calendar = await openFullscreen(page);
            const week = calendar.locator('.t-week');
            const days = calendar.locator('.t-calendar').first();

            await expect.poll(async () => getSafeAreaOverlap(days, insets)).toBe(0);
            await expect
                .poll(async () => getHorizontalBounds(days))
                .toEqual(await getHorizontalBounds(week));
        });

        test('keeps days under the selected year when they fit', async ({page}) => {
            const calendar = await openFullscreen(page);
            const year = calendar.locator('.t-year[data-state="active"]');
            const days = calendar.locator('.t-calendar').first();

            await expect
                .poll(async () => {
                    const [yearCenter = 0, daysCenter = 0] = await Promise.all(
                        [year, days].map(async (element) =>
                            getHorizontalBounds(element).then(
                                ([left, right]) => (left + right) / 2,
                            ),
                        ),
                    );

                    return Math.abs(yearCenter - daysCenter);
                })
                .toBeLessThan(1);
        });

        test('leaves calendar embedded in the page as is', async ({page}) => {
            const cdp = await page.context().newCDPSession(page);
            const calendar = new TuiDocumentationPagePO(page)
                .getExample('#range')
                .locator('tui-mobile-calendar._initialized');

            const content = [
                calendar.locator('.t-label'),
                calendar.locator('.t-week'),
                calendar.locator('.t-calendar').first(),
            ];

            const getBounds = async (): Promise<Array<[number, number]>> =>
                Promise.all(content.map(getHorizontalBounds));

            const withSafeArea = await getBounds();

            await cdp.send('Emulation.setSafeAreaInsetsOverride', {insets: {}});
            await expect.poll(getBounds).toEqual(withSafeArea);
        });
    });

    test('keeps months in sync with their scroll offset in zoneless mode', async ({
        page,
    }) => {
        await tuiGoto(page, `${DemoRoute.MobileCalendar}/API?max$=0`);
        const {demo} = new TuiDocumentationPagePO(page);
        const viewport = demo.locator('tui-mobile-calendar._initialized .t-months');

        await expect(viewport.locator('.t-cell_today')).toBeInViewport();

        const {emptyFrames, offsetChanges, staleMonths} = await viewport.evaluate(
            async (viewport) => {
                const content = viewport.querySelector<HTMLElement>(
                    '.cdk-virtual-scroll-content-wrapper',
                );

                if (!content) {
                    throw new Error('Missing calendar scroll content');
                }

                const getFirstMonth = (): string =>
                    content.querySelector('.t-month')?.textContent?.trim() ?? '';

                const staleMonths: string[] = [];
                let month = getFirstMonth();
                let offset = content.style.transform;
                let offsetChanges = 0;
                let emptyFrames = 0;

                const observer = new MutationObserver(() => {
                    const nextOffset = content.style.transform;
                    const nextMonth = getFirstMonth();

                    if (nextOffset !== offset) {
                        offsetChanges++;

                        if (nextMonth === month) {
                            staleMonths.push(nextMonth);
                        }
                    }

                    offset = nextOffset;
                    month = nextMonth;
                });

                observer.observe(content, {attributeFilter: ['style']});

                for (let frame = 0; frame < 35; frame++) {
                    await new Promise(requestAnimationFrame);

                    const {top, bottom} = viewport.getBoundingClientRect();
                    const hasVisibleMonth = Array.from(content.children).some((month) => {
                        const bounds = month.getBoundingClientRect();

                        return bounds.bottom > top && bounds.top < bottom;
                    });

                    emptyFrames += Number(!hasVisibleMonth);
                    viewport.scrollTop += 73;
                }

                observer.disconnect();

                return {emptyFrames, offsetChanges, staleMonths};
            },
        );

        expect(offsetChanges).toBeGreaterThan(0);
        expect(staleMonths).toEqual([]);
        expect(emptyFrames).toBe(0);
    });
});

async function openFullscreen(page: Page): Promise<Locator> {
    await new TuiDocumentationPagePO(page)
        .getExample('#custom-dropdown')
        .getByRole('button', {name: 'Choose a date'})
        .click();

    return page.locator('tui-mobile-calendar-dropdown tui-mobile-calendar._initialized');
}

async function getHorizontalBounds(element: Locator): Promise<[number, number]> {
    return element.evaluate((node): [number, number] => {
        const {left, right} = node.getBoundingClientRect();

        return [left, right];
    });
}

async function getSafeAreaOverlap(
    element: Locator,
    {left = 0, right = 0}: {left?: number; right?: number},
): Promise<number> {
    return element.evaluate(
        (node, safeArea) => {
            const rect = node.getBoundingClientRect();

            return Math.round(
                Math.max(0, safeArea.left - rect.left) +
                    Math.max(0, rect.right - innerWidth + safeArea.right),
            );
        },
        {left, right},
    );
}
