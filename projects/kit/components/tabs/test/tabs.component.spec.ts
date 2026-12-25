import {
    ChangeDetectionStrategy,
    Component,
    type DebugElement,
    input,
    model,
    viewChild,
} from '@angular/core';
import {type ComponentFixture, TestBed} from '@angular/core/testing';
import {By} from '@angular/platform-browser';
import {TuiItem} from '@taiga-ui/cdk';
import {provideTaiga, TuiHint} from '@taiga-ui/core';
import {TUI_TAB_ACTIVATE, TuiTabs, TuiTabsDirective} from '@taiga-ui/kit';

describe('Tabs', () => {
    @Component({
        imports: [TuiTabs],
        template: `
            <tui-tabs
                [(activeItemIndex)]="activeItemIndex"
                (${TUI_TAB_ACTIVATE})="onTabActivate()"
            >
                @for (tab of tabs(); track $index) {
                    <button tuiTab>{{ tab }}</button>
                }
            </tui-tabs>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {
        public readonly tabsDirective = viewChild.required(TuiTabsDirective);
        public readonly activeItemIndex = model(0);
        public readonly tabs = input([1, 2, 3]);

        public onTabActivate(): void {}
    }

    @Component({
        imports: [TuiHint, TuiTabs],
        template: `
            <tui-tabs>
                <button
                    tuiHint="Hint"
                    tuiTab
                >
                    First
                </button>
                <button tuiTab>Second</button>
            </tui-tabs>
        `,
    })
    class WithHint {}

    @Component({
        imports: [TuiItem, TuiTabs],
        template: `
            <tui-tabs-with-more moreContent="More">
                <button
                    *tuiItem
                    tuiTab
                >
                    First
                </button>
                <button
                    *tuiItem
                    tuiTab
                >
                    Second
                </button>
            </tui-tabs-with-more>
        `,
    })
    class WithMore {}

    let fixture: ComponentFixture<Test>;
    let component: Test;

    beforeEach(async () => {
        TestBed.configureTestingModule({
            imports: [Test, WithHint, WithMore],
            providers: [provideTaiga()],
        });
        await TestBed.compileComponents();

        fixture = TestBed.createComponent(Test);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    function getTabs(): DebugElement[] {
        return fixture.debugElement.queryAll(By.css('[tuiTab]'));
    }

    it('keeps hint anchor when selection changes', () => {
        const hintFixture = TestBed.createComponent(WithHint);

        hintFixture.detectChanges();

        const root = hintFixture.nativeElement as HTMLElement;
        const first = root.querySelector<HTMLElement>('[tuiHint]')!;
        const second = first.nextElementSibling as HTMLElement;
        const hintAnchor = first.getAttribute('data-tui-anchor');

        expect(hintAnchor).toMatch(/^--/);
        expect(first.style.getPropertyValue('--tui-anchor')).toBe(hintAnchor);
        expect(first.classList.contains('_active')).toBe(true);

        second.click();
        hintFixture.detectChanges();

        expect(first.classList.contains('_active')).toBe(false);
        expect(second.classList.contains('_active')).toBe(true);
        expect(first.style.getPropertyValue('--tui-anchor')).toMatch(/^--/);
    });

    describe('horizontal arrow keys', () => {
        function press(key: string): void {
            document.activeElement?.dispatchEvent(
                new KeyboardEvent('keydown', {key, bubbles: true, cancelable: true}),
            );
        }

        // jsdom does not match ":scope" in a descendant selector, so each host gets its own "dir"
        function setDirection(root: HTMLElement, dir: string): void {
            root.querySelectorAll('tui-tabs, nav, tui-tabs-with-more').forEach((host) =>
                host.setAttribute('dir', dir),
            );
        }

        function getFocused(): string | undefined {
            return document.activeElement?.textContent?.trim();
        }

        it.each([
            {dir: 'ltr', next: 'ArrowRight', previous: 'ArrowLeft'},
            {dir: 'rtl', next: 'ArrowLeft', previous: 'ArrowRight'},
        ])('move focus in the visual direction in $dir', ({dir, next, previous}) => {
            setDirection(fixture.nativeElement, dir);
            getTabs()[1]?.nativeElement.focus();

            press(next);

            expect(getFocused()).toBe('3');

            press(previous);
            press(previous);

            expect(getFocused()).toBe('1');
        });

        it.each([
            {dir: 'ltr', next: 'ArrowRight', previous: 'ArrowLeft'},
            {dir: 'rtl', next: 'ArrowLeft', previous: 'ArrowRight'},
        ])('reach the "more" button and return in $dir', ({dir, next, previous}) => {
            const moreFixture = TestBed.createComponent(WithMore);

            moreFixture.detectChanges();

            const root = moreFixture.nativeElement as HTMLElement;

            setDirection(root, dir);
            root.querySelectorAll<HTMLElement>('[tuiTab]')[1]?.focus();

            press(previous);
            press(next);

            expect(getFocused()).toBe('Second');

            press(next);

            expect(getFocused()).toBe('More');

            press(next);

            expect(getFocused()).toBe('More');

            press(previous);

            expect(getFocused()).toBe('Second');
        });
    });

    describe('Tabs component', () => {
        it('should render all tabs', () => {
            const tabs = [1, 2, 3, 4, 5];

            fixture.componentRef.setInput('tabs', tabs);
            fixture.detectChanges();

            expect(getTabs().length).toBe(tabs.length);
        });

        it('when you click on a tab it changes the active tab', () => {
            const [firstTab, secondTab] = getTabs().map(
                (tab) => tab.nativeElement as HTMLButtonElement,
            );

            expect(firstTab).toEqual(component.tabsDirective().activeElement);

            secondTab?.click();
            fixture.detectChanges();

            expect(firstTab).not.toEqual(component.tabsDirective().activeElement);
            expect(secondTab).toEqual(component.tabsDirective().activeElement);
        });

        it('when you click on a tab tui-tab-activate event emits once', () => {
            const [firstTab, secondTab] = getTabs().map(
                (tab) => tab.nativeElement as HTMLButtonElement,
            );

            secondTab?.click();
            fixture.detectChanges();

            jest.spyOn(component, 'onTabActivate');

            firstTab?.click();
            fixture.detectChanges();

            expect(component.activeItemIndex()).toBe(0);
            expect(component.onTabActivate).toHaveBeenCalledTimes(1);
        });

        it('when a tab is active, it has the class _active', () => {
            const [firstTab, secondTab] = getTabs().map(
                (tab) => tab.nativeElement as HTMLButtonElement,
            );

            expect(firstTab?.classList.contains('_active')).toBeTruthy();
            expect(secondTab?.classList.contains('_active')).toBeFalsy();

            secondTab?.click();
            fixture.detectChanges();

            expect(firstTab?.classList.contains('_active')).toBeFalsy();
            expect(secondTab?.classList.contains('_active')).toBeTruthy();
        });
    });
});
