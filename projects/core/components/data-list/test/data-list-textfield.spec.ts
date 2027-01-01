import {ChangeDetectionStrategy, Component} from '@angular/core';
import {type ComponentFixture, TestBed} from '@angular/core/testing';
import {provideTaiga, TuiDataList} from '@taiga-ui/core';

describe('DataList with textfields inside', () => {
    @Component({
        imports: [TuiDataList],
        template: `
            <button
                id="origin"
                type="button"
            >
                Origin
            </button>
            <tui-data-list>
                <input id="input" />
                <textarea id="textarea"></textarea>
                <button
                    id="first"
                    tuiOption
                >
                    First
                    <input
                        id="checkbox"
                        type="checkbox"
                    />
                </button>
                <button
                    id="second"
                    tuiOption
                >
                    Second
                    <input
                        id="radio"
                        type="radio"
                    />
                </button>
            </tui-data-list>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {}

    let fixture: ComponentFixture<Test>;

    beforeEach(async () => {
        TestBed.configureTestingModule({providers: [provideTaiga()]});
        fixture = TestBed.createComponent(Test);
        fixture.detectChanges();
        await fixture.whenStable();
    });

    function get(selector: string): HTMLElement {
        return fixture.nativeElement.querySelector(selector);
    }

    function dispatch(selector: string, event: Event): Event {
        get(selector).dispatchEvent(event);

        return event;
    }

    function mousedown(selector: string): Event {
        return dispatch(
            selector,
            new MouseEvent('mousedown', {bubbles: true, cancelable: true}),
        );
    }

    function press(selector: string, key: string): Event {
        return dispatch(
            selector,
            new KeyboardEvent('keydown', {key, bubbles: true, cancelable: true}),
        );
    }

    function focusFromOrigin(selector: string): void {
        get('#origin').focus();
        get(selector).focus();
    }

    describe('mousedown', () => {
        it.each(['#input', '#textarea'])('is not prevented on %s', (selector) => {
            expect(mousedown(selector).defaultPrevented).toBe(false);
        });

        it.each(['#first', '#checkbox', '#radio'])('is prevented on %s', (selector) => {
            expect(mousedown(selector).defaultPrevented).toBe(true);
        });
    });

    describe('vertical arrows', () => {
        it.each(['ArrowDown', 'ArrowUp'])('move the caret in textarea on %s', (key) => {
            get('#textarea').focus();

            expect(press('#textarea', key).defaultPrevented).toBe(false);
            expect(document.activeElement?.id).toBe('textarea');
        });

        it('move focus from input to the first option', () => {
            get('#input').focus();

            expect(press('#input', 'ArrowDown').defaultPrevented).toBe(true);
            expect(document.activeElement?.id).toBe('first');
        });

        it('move focus between options', () => {
            get('#first').focus();

            expect(press('#first', 'ArrowDown').defaultPrevented).toBe(true);
            expect(document.activeElement?.id).toBe('second');

            expect(press('#second', 'ArrowUp').defaultPrevented).toBe(true);
            expect(document.activeElement?.id).toBe('first');
        });
    });

    describe.each(['mouseleave', 'wheel'])('%s', (type) => {
        it.each(['input', 'textarea'])('keeps focus in %s', (id) => {
            focusFromOrigin(`#${id}`);
            dispatch('tui-data-list', new Event(type));

            expect(document.activeElement?.id).toBe(id);
        });

        it.each(['first', 'checkbox'])('returns focus from %s to the origin', (id) => {
            focusFromOrigin(`#${id}`);
            dispatch('tui-data-list', new Event(type));

            expect(document.activeElement?.id).toBe('origin');
        });
    });

    it.each(['input', 'textarea'])('returns focus from %s to the origin on Tab', (id) => {
        focusFromOrigin(`#${id}`);
        press(`#${id}`, 'Tab');

        expect(document.activeElement?.id).toBe('origin');
    });
});
