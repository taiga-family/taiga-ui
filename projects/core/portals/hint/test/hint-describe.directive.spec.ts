import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {
    type ComponentFixture,
    discardPeriodicTasks,
    fakeAsync,
    TestBed,
    tick,
} from '@angular/core/testing';
import {provideTaiga, TuiHint, TuiRoot} from '@taiga-ui/core';

describe('HintDescribe', () => {
    @Component({
        imports: [TuiHint, TuiRoot],
        template: `
            <tui-root>
                <button
                    id="outside"
                    type="button"
                >
                    Outside
                </button>
                <input
                    id="host"
                    tuiHint="Own hint"
                    tuiHintDescribe
                />
                <span
                    tuiHint="External hint"
                    tuiHintDescribe="target"
                ></span>
                @if (target()) {
                    <input id="target" />
                }
            </tui-root>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {
        public readonly target = signal(true);
    }

    let fixture: ComponentFixture<Test>;

    beforeEach(async () => {
        TestBed.configureTestingModule({
            imports: [Test],
            providers: [provideTaiga()],
        });
        await TestBed.compileComponents();
        fixture = TestBed.createComponent(Test);
        fixture.detectChanges();
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('does not add listeners to document for every hint on a key press', () => {
        const spy = jest.spyOn(document, 'addEventListener');

        press('keydown', '#outside');
        press('keyup', '#outside');

        expect(spy).toHaveBeenCalledTimes(1);
    });

    it('shows after a second of keyboard focus', fakeAsync(() => {
        tabTo('#host');
        wait(999);

        expect(getHint()).toBeUndefined();

        wait(1);

        expect(getHint()).toBe('Own hint');
    }));

    it('does not show on mouse focus, even after typing', fakeAsync(() => {
        get('#host').focus();
        wait(1000);

        expect(getHint()).toBeUndefined();

        press('keydown', '#host');
        press('keyup', '#host');
        wait(1000);

        expect(getHint()).toBeUndefined();
    }));

    it('hides on a key press', fakeAsync(() => {
        tabTo('#host');
        wait(1000);
        press('keydown', '#host');
        wait(0);

        expect(getHint()).toBeUndefined();
    }));

    it('hides on blur', fakeAsync(() => {
        tabTo('#host');
        wait(1000);
        get('#host').blur();
        wait(0);

        expect(getHint()).toBeUndefined();
    }));

    it('shows on keyboard focus of the element with the given id', fakeAsync(() => {
        tabTo('#target');
        wait(1000);

        expect(getHint()).toBe('External hint');
    }));

    it('finds an element with the given id that is rendered later', fakeAsync(() => {
        fixture.componentInstance.target.set(false);
        fixture.detectChanges();
        get('#outside').focus();
        fixture.componentInstance.target.set(true);
        fixture.detectChanges();
        tabTo('#target');
        wait(1000);

        expect(getHint()).toBe('External hint');
    }));

    function tabTo(selector: string): void {
        press('keydown', '#outside');
        get(selector).focus();
        press('keyup', selector);
    }

    function press(type: 'keydown' | 'keyup', selector: string): void {
        get(selector).dispatchEvent(new KeyboardEvent(type, {bubbles: true}));
    }

    function wait(ms: number): void {
        tick(ms);
        fixture.detectChanges();
        discardPeriodicTasks();
    }

    function get(selector: string): HTMLElement {
        return document.querySelector<HTMLElement>(selector)!;
    }

    function getHint(): string | undefined {
        return document.querySelector('tui-hint')?.textContent?.trim();
    }
});
