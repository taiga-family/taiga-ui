import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {type ComponentFixture, fakeAsync, TestBed, tick} from '@angular/core/testing';
import {By} from '@angular/platform-browser';
import {
    provideTaiga,
    TuiDialogService,
    TuiDropdown,
    TuiDropdownHover,
    tuiDropdownHoverOptionsProvider,
    TuiRoot,
} from '@taiga-ui/core';

describe('TuiDropdownHover', () => {
    @Component({
        imports: [TuiDropdown, TuiRoot],
        template: `
            <tui-root>
                <button
                    class="before"
                    type="button"
                >
                    Before
                </button>
                <button
                    tuiDropdown="Dropdown content"
                    tuiDropdownHover
                    type="button"
                    (click)="dialogs.open('Dialog').subscribe()"
                >
                    Hover me
                </button>
                <button
                    class="after"
                    type="button"
                >
                    After
                </button>
                <div
                    class="multiple"
                    tuiDropdown="Dropdown content"
                    tuiDropdownHover
                >
                    <button
                        class="first"
                        type="button"
                    >
                        First
                    </button>
                    <button
                        class="second"
                        type="button"
                    >
                        Second
                    </button>
                </div>
                <div
                    class="dismissible"
                    tuiDropdown="Dropdown content"
                    tuiDropdownAuto
                    tuiDropdownHover
                >
                    <button
                        class="dismiss-first"
                        type="button"
                    >
                        First
                    </button>
                    <button
                        class="dismiss-second"
                        type="button"
                    >
                        Second
                    </button>
                </div>
            </tui-root>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {
        public readonly dialogs = inject(TuiDialogService);
    }

    let fixture: ComponentFixture<Test>;

    beforeEach(async () => {
        TestBed.configureTestingModule({
            imports: [Test],
            providers: [
                provideTaiga(),
                tuiDropdownHoverOptionsProvider({showDelay: 0, hideDelay: 500}),
            ],
        });
        await TestBed.compileComponents();
        fixture = TestBed.createComponent(Test);
        fixture.detectChanges();
    });

    function getHover(): TuiDropdownHover {
        return fixture.debugElement
            .query(By.directive(TuiDropdownHover))
            .injector.get(TuiDropdownHover);
    }

    function getTrigger(): HTMLButtonElement {
        return fixture.debugElement.query(By.directive(TuiDropdownHover)).nativeElement;
    }

    function getButton(selector: string): HTMLButtonElement {
        return fixture.nativeElement.querySelector(selector);
    }

    function mouseover(element: Element): void {
        element.dispatchEvent(new MouseEvent('mouseover', {bubbles: true}));
    }

    function mouseout(element: Element, relatedTarget: Element): void {
        element.dispatchEvent(new MouseEvent('mouseout', {bubbles: true, relatedTarget}));
    }

    function openDropdown(): void {
        const button = getTrigger();

        button.focus();
        mouseover(button);
        tick();
        fixture.detectChanges();

        expect(getHover().hovered()).toBe(true);
        expect(fixture.nativeElement.querySelector('tui-dropdown')).not.toBeNull();
    }

    it('is not hovered when the pointer is over a dialog obscuring the dropdown', fakeAsync(() => {
        openDropdown();
        getTrigger().click();
        fixture.detectChanges();
        tick();

        const dialog = fixture.nativeElement.querySelector('tui-dialog');

        expect(dialog).not.toBeNull();

        mouseover(dialog);
        tick(500);
        fixture.detectChanges();

        expect(getHover().hovered()).toBe(false);

        fixture.destroy();
    }));

    it('closes when focus moves to the next element', fakeAsync(() => {
        openDropdown();
        getButton('.after').focus();
        tick();
        fixture.detectChanges();

        expect(getHover().hovered()).toBe(false);
        expect(fixture.nativeElement.querySelector('tui-dropdown')).toBeNull();
    }));

    it('preserves the mouseout hide delay', fakeAsync(() => {
        openDropdown();
        mouseout(getTrigger(), getButton('.after'));
        tick(499);

        expect(getHover().hovered()).toBe(true);

        tick(1);
        fixture.detectChanges();

        expect(getHover().hovered()).toBe(false);
        expect(fixture.nativeElement.querySelector('tui-dropdown')).toBeNull();
    }));

    it('closes on focus loss even while a mouseout hide is pending', fakeAsync(() => {
        openDropdown();
        mouseout(getTrigger(), getButton('.after'));
        tick(250);

        expect(getHover().hovered()).toBe(true);

        getButton('.after').focus();
        tick();
        fixture.detectChanges();

        expect(getHover().hovered()).toBe(false);
        expect(fixture.nativeElement.querySelector('tui-dropdown')).toBeNull();
    }));

    it('cancels a pending mouseout hide when focus enters the open dropdown host', fakeAsync(() => {
        getButton('.before').focus();
        mouseover(getTrigger());
        tick();
        fixture.detectChanges();

        expect(getHover().hovered()).toBe(true);

        mouseout(getTrigger(), getButton('.after'));
        tick(250);
        getTrigger().focus();
        tick(500);
        fixture.detectChanges();

        expect(getHover().hovered()).toBe(true);
        expect(fixture.nativeElement.querySelector('tui-dropdown')).not.toBeNull();
    }));

    it('does not open a closed dropdown when focus moves between host children', fakeAsync(() => {
        getButton('.first').focus();
        getButton('.second').focus();
        tick(500);
        fixture.detectChanges();

        const hover = fixture.debugElement
            .query(By.css('.multiple'))
            .injector.get(TuiDropdownHover);

        expect(hover.hovered()).toBe(false);
        expect(fixture.nativeElement.querySelector('tui-dropdown')).toBeNull();
    }));

    it('keeps an open dropdown when focus moves between host children', fakeAsync(() => {
        const first = getButton('.first');
        const hover = fixture.debugElement
            .query(By.css('.multiple'))
            .injector.get(TuiDropdownHover);

        first.focus();
        mouseover(first);
        tick();
        fixture.detectChanges();

        expect(hover.hovered()).toBe(true);

        getButton('.second').focus();
        tick(500);
        fixture.detectChanges();

        expect(hover.hovered()).toBe(true);
        expect(fixture.nativeElement.querySelector('tui-dropdown')).not.toBeNull();
    }));

    it('does not reopen a dismissed dropdown on focusin', fakeAsync(() => {
        const first = getButton('.dismiss-first');
        const hover = fixture.debugElement
            .query(By.css('.dismissible'))
            .injector.get(TuiDropdownHover);

        first.focus();
        mouseover(first);
        tick();
        fixture.detectChanges();

        expect(hover.hovered()).toBe(true);
        expect(fixture.nativeElement.querySelector('tui-dropdown')).not.toBeNull();

        first.click();
        fixture.detectChanges();
        tick();

        expect(hover.hovered()).toBe(true);
        expect(fixture.nativeElement.querySelector('tui-dropdown')).toBeNull();

        getButton('.dismiss-second').focus();
        tick(500);
        fixture.detectChanges();

        expect(hover.hovered()).toBe(false);
        expect(fixture.nativeElement.querySelector('tui-dropdown')).toBeNull();
    }));

    it('closes when focus moves to the previous element', fakeAsync(() => {
        openDropdown();
        getButton('.before').focus();
        tick();
        fixture.detectChanges();

        expect(getHover().hovered()).toBe(false);
        expect(fixture.nativeElement.querySelector('tui-dropdown')).toBeNull();
    }));
});
