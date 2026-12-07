import {type Provider} from '@angular/core';
import {type ComponentFixture, TestBed} from '@angular/core/testing';
import {NoopAnimationsModule} from '@angular/platform-browser/animations';
import {TUI_THEME, TuiRoot} from '@taiga-ui/core';
import {NG_EVENT_PLUGINS} from '@taiga-ui/event-plugins';

describe('root', () => {
    let fixture: ComponentFixture<TuiRoot>;
    let root: HTMLElement;

    async function createRoot(providers: Provider[] = []): Promise<void> {
        TestBed.configureTestingModule({
            imports: [TuiRoot, NoopAnimationsModule],
            providers: [NG_EVENT_PLUGINS, providers],
        });
        await TestBed.compileComponents();
        fixture = TestBed.createComponent(TuiRoot);
        root = fixture.nativeElement;

        fixture.detectChanges();
    }

    describe('version', () => {
        beforeEach(async () => createRoot());

        it('root has data-tui-version attribute', () => {
            expect(root.dataset.tuiVersion).toBeDefined();
        });

        it('there is some data-tui-version value', () => {
            expect(root.dataset.tuiVersion).not.toBe('undefined');
        });
    });

    describe('data-tui-theme on <html>', () => {
        const html = document.documentElement;

        beforeEach(() => html.removeAttribute('data-tui-theme'));

        afterEach(() => html.removeAttribute('data-tui-theme'));

        it('is set from TUI_THEME by default', async () => {
            await createRoot();

            expect(html.getAttribute('data-tui-theme')).toBe('taiga ui');
        });

        it('is not set when TUI_THEME is empty', async () => {
            await createRoot([{provide: TUI_THEME, useValue: ''}]);

            expect(html.hasAttribute('data-tui-theme')).toBe(false);
        });

        it('keeps the host value when TUI_THEME is empty', async () => {
            html.setAttribute('data-tui-theme', 'dark');

            await createRoot([{provide: TUI_THEME, useValue: ''}]);

            expect(html.getAttribute('data-tui-theme')).toBe('dark');
        });
    });
});
