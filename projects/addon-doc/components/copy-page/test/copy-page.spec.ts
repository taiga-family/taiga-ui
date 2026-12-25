import {Clipboard} from '@angular/cdk/clipboard';
import {APP_BASE_HREF, HashLocationStrategy, LocationStrategy} from '@angular/common';
import {ChangeDetectionStrategy, Component, NgZone, signal} from '@angular/core';
import {type ComponentFixture, TestBed} from '@angular/core/testing';
import {provideRouter, Router, type Routes} from '@angular/router';
import {
    TUI_DOC_MARKDOWN_ROUTE_HANDLER,
    TuiDocCopyPage,
    TuiDocPageMarkdown,
} from '@taiga-ui/addon-doc';
import {provideTaiga} from '@taiga-ui/core';
import {TUI_ENGLISH_LANGUAGE, TUI_LANGUAGE} from '@taiga-ui/i18n';

@Component({template: '', changeDetection: ChangeDetectionStrategy.OnPush})
class Stub {}

const ROUTES: Routes = [
    {path: '', component: Stub},
    {path: 'simple', component: Stub},
    {path: 'tabbed', component: Stub, children: [{path: ':tab', component: Stub}]},
];

const MARKDOWN_LINK = 'link[rel="alternate"][type="text/markdown"]';

async function open(
    url: string,
    baseHref = '/',
    providers: unknown[] = [],
): Promise<ComponentFixture<TuiDocCopyPage>> {
    TestBed.configureTestingModule({
        providers: [
            provideTaiga(),
            provideRouter(ROUTES),
            {provide: APP_BASE_HREF, useValue: baseHref},
            ...providers,
        ],
    });

    // The twin is resolved as the action is created, so navigate first.
    await TestBed.inject(Router).navigateByUrl(url);

    const fixture = TestBed.createComponent(TuiDocCopyPage);

    fixture.detectChanges();

    return fixture;
}

// The service is provided by the action rather than in root, so it is reached through it.
function twin(fixture: ComponentFixture<TuiDocCopyPage>): string {
    return fixture.debugElement.injector.get(TuiDocPageMarkdown).url();
}

async function copyAction(fixture: ComponentFixture<TuiDocCopyPage>): Promise<void> {
    await (fixture.componentInstance as unknown as {copy(): Promise<void>}).copy();
}

function href(): string | null | undefined {
    return document.head.querySelector(MARKDOWN_LINK)?.getAttribute('href');
}

function label(fixture: ComponentFixture<TuiDocCopyPage>): string {
    fixture.detectChanges();

    return fixture.nativeElement.querySelector('.t-action').textContent.trim();
}

describe('Copy page', () => {
    afterEach(() => {
        TestBed.resetTestingModule();
    });

    describe('twin URL', () => {
        it('points at the twin of the page currently open', async () => {
            expect(twin(await open('/simple'))).toBe('/simple.md');
        });

        it('ignores query and hash', async () => {
            expect(twin(await open('/simple?tab=1#anchor'))).toBe('/simple.md');
        });

        it('shares a single twin across the tabs of one page', async () => {
            expect(twin(await open('/tabbed/API'))).toBe('/tabbed.md');
        });

        it('keeps the page of a tabbed route opened with a trailing slash', async () => {
            expect(twin(await open('/tabbed/'))).toBe('/tabbed.md');
        });

        it('resolves against the base href the portal is deployed under', async () => {
            expect(twin(await open('/simple', '/v5/'))).toBe('/v5/simple.md');
        });

        it('points at a file rather than a fragment under hash routing', async () => {
            const fixture = await open('/simple', '/', [
                {provide: LocationStrategy, useClass: HashLocationStrategy},
            ]);

            expect(twin(fixture)).toBe('/simple.md');
        });

        // A portal may serve one page at two URLs — an empty route aliasing a named one —
        // while generating the twin for the named route alone. The root route reaches the
        // handler as an empty string, which is what makes such a fallback expressible.
        it('lets a portal send the root route to the twin of another', async () => {
            const fixture = await open('/', '/', [
                {
                    provide: TUI_DOC_MARKDOWN_ROUTE_HANDLER,
                    useValue: (route: string) => route || '/simple',
                },
            ]);

            expect(twin(fixture)).toBe('/simple.md');
        });
    });

    describe('<link rel="alternate">', () => {
        it('announces the twin to crawlers while the page is open', async () => {
            const fixture = await open('/simple');

            expect(href()).toBe('/simple.md');

            fixture.destroy();

            expect(document.head.querySelector(MARKDOWN_LINK)).toBeNull();
        });

        // Hydration replays the constructor over the server-rendered head: creating a second
        // element there would leave the stale one behind for crawlers to follow.
        it('claims the server-rendered element instead of adding a second', async () => {
            const rendered = document.createElement('link');

            rendered.rel = 'alternate';
            rendered.type = 'text/markdown';
            rendered.href = '/simple.md';
            document.head.appendChild(rendered);

            const fixture = await open('/tabbed/API');

            expect(document.head.querySelectorAll(MARKDOWN_LINK)).toHaveLength(1);
            expect(rendered.getAttribute('href')).toBe('/tabbed.md');

            fixture.destroy();

            expect(document.head.querySelector(MARKDOWN_LINK)).toBeNull();
        });

        it('follows navigation', async () => {
            const fixture = await open('/simple');

            await TestBed.inject(Router).navigateByUrl('/tabbed/API');
            fixture.detectChanges();

            expect(href()).toBe('/tabbed.md');
        });
    });

    describe('texts', () => {
        // Packs compiled against an older version have no copyPageTexts key at all.
        it('falls back to English for a pack without copyPageTexts', async () => {
            const pack = {...TUI_ENGLISH_LANGUAGE};

            Reflect.deleteProperty(pack, 'copyPageTexts');

            const fixture = await open('/simple', '/', [
                {provide: TUI_LANGUAGE, useValue: signal(pack)},
            ]);

            expect(label(fixture)).toBe('Copy page');
            expect(
                fixture.nativeElement.querySelector('.t-toggle').textContent.trim(),
            ).toBe('More');
        });

        it('uses the texts of the language pack', async () => {
            const fixture = await open('/simple', '/', [
                {
                    provide: TUI_LANGUAGE,
                    useValue: signal({
                        ...TUI_ENGLISH_LANGUAGE,
                        copyPageTexts: ['Скопировать', 'Готово', 'Ещё', 'Markdown'],
                    }),
                },
            ]);

            expect(label(fixture)).toBe('Скопировать');
        });
    });

    describe('copying', () => {
        const original = globalThis.fetch;

        function stubMarkdown(markdown: string, contentType = 'text/markdown'): void {
            globalThis.fetch = jest.fn().mockResolvedValue({
                ok: true,
                headers: {get: () => contentType},
                text: async () => Promise.resolve(markdown),
            });
        }

        function stubSlowMarkdown(markdown: string): () => void {
            let respond = (): void => {};

            globalThis.fetch = jest.fn().mockImplementation(
                async (_: unknown, init?: RequestInit) =>
                    new Promise((resolve, reject) => {
                        init?.signal?.addEventListener('abort', () =>
                            reject(new Error()),
                        );
                        respond = () =>
                            resolve({
                                ok: true,
                                headers: {get: () => 'text/markdown'},
                                text: async () => Promise.resolve(markdown),
                            });
                    }),
            );

            return () => respond();
        }

        afterEach(() => {
            globalThis.fetch = original;
        });

        it('copies the fetched markdown', async () => {
            const fixture = await open('/simple');

            stubMarkdown('# Simple');

            const copy = jest
                .spyOn(TestBed.inject(Clipboard), 'copy')
                .mockReturnValue(true);

            await copyAction(fixture);

            expect(copy).toHaveBeenCalledWith('# Simple');
        });

        // A portal serving no twin answers with the SPA shell rather than a 404.
        it('copies nothing when the twin is missing', async () => {
            const fixture = await open('/simple');

            stubMarkdown('<!doctype html>', 'text/html');

            const copy = jest
                .spyOn(TestBed.inject(Clipboard), 'copy')
                .mockReturnValue(true);

            await copyAction(fixture);

            expect(copy).not.toHaveBeenCalled();
        });

        it('copies nothing when the twin is empty', async () => {
            const fixture = await open('/simple');

            stubMarkdown('');

            const copy = jest
                .spyOn(TestBed.inject(Clipboard), 'copy')
                .mockReturnValue(true);

            await copyAction(fixture);

            expect(copy).not.toHaveBeenCalled();
        });

        it('drops a copy still loading once the page is left', async () => {
            const fixture = await open('/simple');
            const respond = stubSlowMarkdown('# Simple');
            const copy = jest
                .spyOn(TestBed.inject(Clipboard), 'copy')
                .mockReturnValue(true);

            const copying = copyAction(fixture);

            fixture.destroy();
            respond();
            await copying;

            expect(copy).not.toHaveBeenCalled();
        });

        describe('in a secure context', () => {
            class ClipboardItemStub {
                constructor(public readonly items: Record<string, Promise<Blob>>) {}
            }

            const write = jest.fn(
                async ([item]: ClipboardItemStub[]) => item?.items['text/plain'],
            );

            async function written(): Promise<string> {
                const [[item]] = write.mock.calls[0] ?? [[]];
                const blob = await item?.items['text/plain'];

                return new Promise((resolve) => {
                    const reader = new FileReader();

                    reader.onload = () => resolve(String(reader.result));
                    reader.readAsText(blob ?? new Blob());
                });
            }

            beforeEach(() => {
                write.mockClear();
                Object.defineProperty(window, 'ClipboardItem', {
                    value: ClipboardItemStub,
                    configurable: true,
                });
                Object.defineProperty(navigator, 'clipboard', {
                    value: {write},
                    configurable: true,
                });
            });

            afterEach(() => {
                Reflect.deleteProperty(window, 'ClipboardItem');
                Reflect.deleteProperty(navigator, 'clipboard');
            });

            // Chrome and Firefox refuse a write made once a slow twin arrives, past the click.
            it('starts writing within the click, before the twin arrives', async () => {
                const fixture = await open('/simple');

                stubMarkdown('# Simple');

                const copying = copyAction(fixture);

                expect(write).toHaveBeenCalledTimes(1);

                await copying;

                expect(await written()).toBe('# Simple');
                expect(label(fixture)).toBe('Copied!');
            });

            it('copies nothing when the twin is missing', async () => {
                const fixture = await open('/simple');

                stubMarkdown('<!doctype html>', 'text/html');

                await copyAction(fixture);

                expect(label(fixture)).toBe('Copy page');
            });

            it('copies nothing when the twin is empty', async () => {
                const fixture = await open('/simple');

                stubMarkdown('');

                await copyAction(fixture);

                expect(label(fixture)).toBe('Copy page');
                await expect(written()).rejects.toThrow();
            });

            it('drops a copy still loading once the page is left', async () => {
                const fixture = await open('/simple');
                const respond = stubSlowMarkdown('# Simple');
                const copying = copyAction(fixture);

                fixture.destroy();
                respond();
                await copying;

                await expect(written()).rejects.toThrow();
            });

            // A denied permission refuses the write before it reads what it was handed.
            it('leaves no error unhandled when the clipboard refuses up front', async () => {
                const fixture = await open('/simple');
                const errors: unknown[] = [];

                TestBed.inject(NgZone).onError.subscribe((error) => errors.push(error));
                stubMarkdown('<!doctype html>', 'text/html');
                write.mockRejectedValueOnce(new DOMException('', 'NotAllowedError'));

                fixture.nativeElement.querySelector('.t-action').click();
                await fixture.whenStable();
                await new Promise((resolve) => setTimeout(resolve));

                expect(errors).toEqual([]);
            });
        });
    });
});
