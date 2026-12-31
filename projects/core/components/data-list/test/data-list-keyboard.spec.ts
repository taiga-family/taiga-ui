import {ChangeDetectionStrategy, Component, signal, type Type} from '@angular/core';
import {type ComponentFixture, TestBed} from '@angular/core/testing';
import {FormsModule} from '@angular/forms';
import {provideTaiga, TuiDataList, TuiInput, TuiRoot} from '@taiga-ui/core';

describe('DataList Home and End keys', () => {
    @Component({
        imports: [TuiDataList],
        template: `
            <tui-data-list>
                <input />
                <button tuiOption>First</button>
                <tui-opt-group>
                    <button tuiOption>Second</button>
                    <button tuiOption>Third</button>
                </tui-opt-group>
                <button tuiOption>Fourth</button>
            </tui-data-list>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Inline {}

    @Component({
        imports: [TuiDataList],
        template: `
            <input />
            <tui-data-list>
                <a
                    href="#first"
                    tuiOption
                    [disabled]="true"
                >
                    First
                </a>
                <button tuiOption>Second</button>
                <button tuiOption>Third</button>
                <a
                    href="#fourth"
                    tuiOption
                    [disabled]="true"
                >
                    Fourth
                </a>
            </tui-data-list>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Links {}

    @Component({
        imports: [FormsModule, TuiDataList, TuiInput, TuiRoot],
        template: `
            <tui-root>
                <tui-textfield [(open)]="open">
                    <input
                        tuiInput
                        [(ngModel)]="value"
                    />
                    <tui-data-list *tuiDropdown>
                        <button tuiOption>First</button>
                        <button tuiOption>Second</button>
                        <button tuiOption>Third</button>
                    </tui-data-list>
                </tui-textfield>
            </tui-root>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Input {
        public readonly open = signal(true);
        public readonly value = signal('Value');
    }

    async function create<T>(component: Type<T>): Promise<ComponentFixture<T>> {
        TestBed.configureTestingModule({providers: [provideTaiga()]});

        const fixture = TestBed.createComponent(component);

        fixture.detectChanges();
        await fixture.whenStable();
        fixture.detectChanges();

        return fixture;
    }

    function getOptions(): HTMLButtonElement[] {
        return Array.from(document.querySelectorAll('button[tuiOption]'));
    }

    function press(key: string): KeyboardEvent {
        const event = new KeyboardEvent('keydown', {
            key,
            bubbles: true,
            cancelable: true,
        });

        document.activeElement?.dispatchEvent(event);

        return event;
    }

    it('move focus to the last and the first option', async () => {
        await create(Inline);

        const options = getOptions();

        options[1]?.focus();

        expect(press('End').defaultPrevented).toBe(true);
        expect(document.activeElement === options[3]).toBe(true);

        expect(press('Home').defaultPrevented).toBe(true);
        expect(document.activeElement === options[0]).toBe(true);
    });

    it('are left to a textfield inside the list', async () => {
        const {nativeElement} = await create(Inline);
        const input: HTMLInputElement = nativeElement.querySelector('input');

        input.focus();

        expect(press('End').defaultPrevented).toBe(false);
        expect(press('Home').defaultPrevented).toBe(false);
        expect(document.activeElement === input).toBe(true);
    });

    it('skip disabled links', async () => {
        await create(Links);

        const options = getOptions();

        options[0]?.focus();
        press('End');

        expect(document.activeElement === options[1]).toBe(true);

        press('Home');

        expect(document.activeElement === options[0]).toBe(true);
    });

    it('work when focus came from an unrelated textfield', async () => {
        const {nativeElement} = await create(Links);
        const options = getOptions();

        nativeElement.querySelector('input').focus();
        options[0]?.focus();

        expect(press('End').defaultPrevented).toBe(true);
        expect(document.activeElement === options[1]).toBe(true);
    });

    it('return focus to the editable textfield of the dropdown', async () => {
        const {nativeElement} = await create(Input);
        const input: HTMLInputElement = nativeElement.querySelector('input');
        const options = getOptions();

        input.focus();
        options[1]?.focus();

        expect(document.activeElement === options[1]).toBe(true);
        expect(press('End').defaultPrevented).toBe(false);
        expect(document.activeElement === input).toBe(true);
    });
});
