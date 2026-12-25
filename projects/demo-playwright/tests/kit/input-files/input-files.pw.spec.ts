import {readFileSync} from 'node:fs';
import {join} from 'node:path';

import {DemoRoute} from '@demo/routes';
import {
    TuiDocumentationApiPagePO,
    TuiDocumentationPagePO,
    tuiGoto,
    waitIcons,
} from '@demo-playwright/utils';
import {expect, type Locator, type Page, test} from '@playwright/test';

test.describe('InputFiles with no-extension file', () => {
    const stubPath = join(__dirname, '../../../stubs/no-extension-file');

    test('Displays name without leading dot and no type', async ({page}) => {
        await tuiGoto(page, `${DemoRoute.InputFiles}/API`);

        const example = new TuiDocumentationApiPagePO(page).demo;

        await example.locator('input[tuiInputFiles]').setInputFiles(stubPath);

        await waitIcons({
            page,
            icons: await example.locator('tui-icon >> visible=true').all(),
        });

        await expect(example.getByText('no-extension-file', {exact: true})).toBeVisible();

        await expect.soft(example).toHaveScreenshot('04-no-extension-file.png');
    });
});

test.describe('InputFiles', () => {
    let example: Locator;

    test.beforeEach(({page}) => {
        example = new TuiDocumentationApiPagePO(page).demo;
    });

    test('can remove and reselect a single file', async ({page}) => {
        await tuiGoto(page, `${DemoRoute.InputFiles}/API`);

        const api = new TuiDocumentationApiPagePO(page);
        const input = example.locator('input[tuiInputFiles]');
        const fileName = 'no-extension-file';
        const path = join(__dirname, '../../../stubs', fileName);

        await api.getRow('[multiple]').locator('input[type="checkbox"]').uncheck();
        await expect(input).toHaveJSProperty('multiple', false);
        await input.setInputFiles(path);
        await expect(example.getByText(fileName, {exact: true})).toBeVisible();
        await example.getByRole('button', {name: 'Remove'}).click();
        await expect(example.getByText(fileName, {exact: true})).toHaveCount(0);
        await input.setInputFiles(path);
        await expect(example.getByText(fileName, {exact: true})).toBeVisible();
    });

    ['english', 'dutch', 'russian'].forEach((language) =>
        test(`Wrong file type (i18n: ${language})`, async ({page}) => {
            await tuiGoto(page, `${DemoRoute.InputFiles}/API?accept=application/pdf`, {
                language,
            });

            await example
                .locator('input[tuiInputFiles]')
                .setInputFiles(join(__dirname, '../../../stubs/web-api.svg'));

            await waitIcons({
                page,
                icons: await example.locator('tui-icon >> visible=true').all(),
            });

            await expect.soft(example).toHaveScreenshot(`01-${language}-input-files.png`);
        }),
    );

    ['english', 'dutch', 'russian'].forEach((language) =>
        test(`File is bigger than (i18n: ${language})`, async ({page}) => {
            await tuiGoto(
                page,
                '/components/input-files/API?accept=image/*&maxFileSize=2000',
                {language},
            );
            await example
                .locator('input[tuiInputFiles]')
                .setInputFiles(join(__dirname, '../../../stubs/web-api.svg'));

            await waitIcons({
                page,
                icons: await example.locator('tui-icon >> visible=true').all(),
            });

            await expect.soft(example).toHaveScreenshot(`02-${language}-input-files.png`);
        }),
    );

    test('ignores a real text drop without files', async ({page}) => {
        await tuiGoto(page, `${DemoRoute.InputFiles}/API`);

        const label = example.locator('label[tuiInputFiles]');
        const input = label.locator('input[tuiInputFiles]');

        await expect(input).toHaveClass(/ng-pristine/);

        await label.evaluate((element) => {
            const source = document.createElement('div');

            source.textContent = 'Drag plain text';
            source.draggable = true;
            source.style.padding = '12px';
            source.addEventListener('dragstart', (event) => {
                event.dataTransfer?.setData('text/plain', 'not a file');
            });

            element.addEventListener('drop', (event) => {
                element.setAttribute(
                    'data-drop-file-count',
                    String((event as DragEvent).dataTransfer?.files.length),
                );
            });

            element.parentElement?.append(source);
        });

        await example.getByText('Drag plain text').dragTo(label);

        await expect(label).toHaveAttribute('data-drop-file-count', '0');
        await expect(input).toHaveClass(/ng-pristine/);
    });

    for (const id of ['#single', '#custom-content', '#template-driven-forms']) {
        test(`${id} explains why an oversized file was rejected`, async ({page}) => {
            await tuiGoto(page, DemoRoute.InputFiles);

            const demo = new TuiDocumentationPagePO(page).getExample(id);

            await demo.locator('label[tuiInputFiles]').evaluate((label) => {
                const dataTransfer = new DataTransfer();

                dataTransfer.items.add(
                    new File([new Uint8Array(32 * 1024 * 1024)], 'large.txt'),
                );
                label.dispatchEvent(new DragEvent('drop', {bubbles: true, dataTransfer}));
            });

            await expect(demo.getByText(/File is larger than/)).toBeVisible();
        });
    }

    test('Camera capture rejects a dropped document without rendering an image', async ({
        page,
    }) => {
        await tuiGoto(page, DemoRoute.InputFiles);

        const demo = new TuiDocumentationPagePO(page).getExample('#camera-capture');

        await demo.locator('label[tuiInputFiles]').evaluate((label) => {
            const dataTransfer = new DataTransfer();

            dataTransfer.items.add(
                new File(['Notes'], 'notes.txt', {type: 'text/plain'}),
            );
            label.dispatchEvent(new DragEvent('drop', {bubbles: true, dataTransfer}));
        });

        await expect(demo.getByText('Wrong file type')).toBeVisible();
        await expect(demo.locator('[tuiFile] img')).toHaveCount(0);
    });

    const longNameImage = {
        name: `${'a'.repeat(220)}.png`,
        mimeType: 'image/png',
        buffer: readFileSync(join(__dirname, '../../../stubs/party-parrot.png')),
    };

    for (const id of ['#single', '#camera-capture', '#template-driven-forms', '/API']) {
        const route =
            id === '/API' ? `${DemoRoute.InputFiles}/API` : DemoRoute.InputFiles;

        const getDemo =
            id === '/API'
                ? (page: Page) => new TuiDocumentationApiPagePO(page).demo
                : (page: Page) => new TuiDocumentationPagePO(page).getExample(id);

        test(`${id} keeps a long filename within the upload result`, async ({page}) => {
            await tuiGoto(page, route);

            const demo = getDemo(page);
            const fade = demo.locator('[tuiFile] [tuiFade]');

            await demo.locator('input[tuiInputFiles]').setInputFiles(longNameImage);
            await expect(fade).toContainText(longNameImage.name);
            await expect(fade).toHaveClass(/_end/);

            const [text, remove] = await Promise.all([
                fade.boundingBox(),
                demo.getByRole('button', {name: 'Remove'}).boundingBox(),
            ]);

            expect(text!.x + text!.width).toBeLessThanOrEqual(remove!.x);
        });
    }

    test('Custom content wraps a long filename without expanding the example', async ({
        page,
    }) => {
        await tuiGoto(page, DemoRoute.InputFiles);

        const demo = new TuiDocumentationPagePO(page).getExample('#custom-content');

        await demo.locator('input[tuiInputFiles]').setInputFiles(longNameImage);

        const name = demo.getByText(`Selected file: ${longNameImage.name}`);

        await expect(name).toBeVisible();
        expect(
            await name.evaluate((element) => element.scrollWidth <= element.clientWidth),
        ).toBe(true);
    });

    test('shows the file count error immediately after a drop', async ({page}) => {
        await tuiGoto(page, DemoRoute.InputFiles);

        const demo = new TuiDocumentationPagePO(page).getExample('#multiple');

        await demo.locator('label[tuiInputFiles]').evaluate((label) => {
            const dataTransfer = new DataTransfer();

            for (let index = 0; index < 6; index++) {
                dataTransfer.items.add(
                    new File(['Notes'], `notes-${index}.txt`, {type: 'text/plain'}),
                );
            }

            label.dispatchEvent(new DragEvent('drop', {bubbles: true, dataTransfer}));
        });

        await expect(demo.locator('[tuiFile]')).toHaveCount(6);
        const error = demo.getByText('Select up to 5 files');

        await expect(error).toBeVisible();
        await demo.getByRole('button', {name: 'Remove'}).last().click();
        await expect(error).toBeHidden();
    });

    test('resizes list rows and preserves large cards when switching layouts', async ({
        page,
    }) => {
        await tuiGoto(page, DemoRoute.InputFiles);

        const multiple = new TuiDocumentationPagePO(page).getExample('#multiple');
        const zone = multiple.locator('label[tuiInputFiles]');
        const dropContent = zone.locator('.drop-content');
        const files = multiple.locator('[tuiFile]');
        const picture = files.filter({hasText: 'bird.png'});
        const documentName = `${'notes'.repeat(44)}.txt`;
        const document = files.filter({hasText: documentName});
        const name = picture.getByText('bird.png', {exact: true});
        const preview = picture.locator('img');
        const icon = document.locator('tui-icon');
        const nameFits = async (): Promise<boolean> =>
            name.evaluate((element) => {
                const range = window.document.createRange();

                range.selectNodeContents(element);

                return (
                    range.getBoundingClientRect().bottom <=
                    (element.closest('[tuiFade]') ?? element).getBoundingClientRect()
                        .bottom
                );
            });

        await expect(zone.getByText('JPG, JPEG, PNG, PDF, TXT')).toBeVisible();
        await expect(zone.locator('tui-icon')).toBeVisible();
        await expect(dropContent).toHaveCSS('row-gap', '4px');
        await zone.locator('input').setInputFiles({
            name: documentName,
            mimeType: 'text/plain',
            buffer: Buffer.from('Notes'),
        });
        await zone.locator('input').setInputFiles({
            name: 'bird.png',
            mimeType: 'image/png',
            buffer: readFileSync(join(__dirname, '../../../stubs/party-parrot.png')),
        });

        await expect(files).toHaveCount(2);
        await expect(picture).toHaveAttribute('data-orientation', 'horizontal');
        const [zoneInList, firstRow] = await Promise.all([
            zone.boundingBox(),
            document.boundingBox(),
        ]);

        expect(firstRow!.y - zoneInList!.y - zoneInList!.height).toBeCloseTo(8);
        await expect(document.locator('[tuiFade]')).toHaveClass(/_end/);
        expect(await nameFits()).toBe(true);
        await expect(preview).toBeVisible();
        await expect(icon).toBeVisible();
        await expect(document.locator('img')).toHaveCount(0);
        await expect(picture).toHaveAttribute('data-size', 'm');
        await expect.poll(async () => (await picture.boundingBox())?.height).toBe(44);
        await multiple.getByRole('radio', {name: 'l', exact: true}).check();
        await expect(zone).toHaveAttribute('data-size', 'l');
        await expect(dropContent).toHaveCSS('row-gap', '2px');
        await expect(picture).toHaveAttribute('data-size', 'l');
        await expect.poll(async () => (await picture.boundingBox())?.height).toBe(56);
        await multiple.getByRole('radio', {name: 's', exact: true}).check();
        await expect(zone).toHaveAttribute('data-size', 's');
        await expect(dropContent).toHaveCSS('row-gap', '2px');
        await expect(picture).toHaveAttribute('data-size', 's');
        await expect.poll(async () => (await picture.boundingBox())?.height).toBe(36);
        await multiple.getByRole('radio', {name: 'Cards'}).check();
        await expect(picture).toHaveAttribute('data-orientation', 'vertical');
        await expect(document).toHaveAttribute('data-orientation', 'vertical');
        await expect(picture).toHaveAttribute('data-size', 'l');
        await expect(name).toBeVisible();
        expect(await nameFits()).toBe(true);
        await expect(preview).toBeVisible();
        await expect(preview).toHaveJSProperty('complete', true);
        await expect(preview).not.toHaveJSProperty('naturalWidth', 0);
        const [pictureCard, documentCard, zoneInCards] = await Promise.all([
            picture.boundingBox(),
            document.boundingBox(),
            zone.boundingBox(),
        ]);

        expect(pictureCard!.y).toBeCloseTo(documentCard!.y);
        expect(pictureCard!.height).toBeLessThan(documentCard!.height);
        expect(documentCard!.y - zoneInCards!.y - zoneInCards!.height).toBeCloseTo(16);
        expect(pictureCard!.x - documentCard!.x - documentCard!.width).toBeCloseTo(16);
        await multiple.getByRole('radio', {name: 'm', exact: true}).check();
        await expect(zone).toHaveAttribute('data-size', 'm');
        await expect(picture).toHaveAttribute('data-size', 'l');
        await expect(icon).toBeVisible();
        await multiple.getByRole('radio', {name: 'List'}).check();
        await expect(picture).toHaveAttribute('data-orientation', 'horizontal');
        await expect(picture).toHaveAttribute('data-size', 'm');
        await picture.getByRole('button', {name: 'Remove'}).click();
        await document.getByRole('button', {name: 'Remove'}).click();
        await expect(files).toHaveCount(0);
    });
});
