import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {FormsModule} from '@angular/forms';
import {provideTaiga, TuiDataList, TuiRoot} from '@taiga-ui/core';
import {TuiSelect} from '@taiga-ui/kit';

describe('Select Home and End keys', () => {
    @Component({
        imports: [FormsModule, TuiDataList, TuiRoot, TuiSelect],
        template: `
            <tui-root>
                <tui-textfield [(open)]="open">
                    <input
                        tuiSelect
                        [(ngModel)]="value"
                    />
                    <tui-data-list *tuiDropdown>
                        <button
                            tuiOption
                            value="First"
                        >
                            First
                        </button>
                        <button
                            tuiOption
                            value="Second"
                        >
                            Second
                        </button>
                        <button
                            tuiOption
                            value="Third"
                        >
                            Third
                        </button>
                    </tui-data-list>
                </tui-textfield>
            </tui-root>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {
        public readonly open = signal(true);
        public readonly value = signal<string | null>('Second');
    }

    function press(key: string): void {
        document.activeElement?.dispatchEvent(
            new KeyboardEvent('keydown', {key, bubbles: true, cancelable: true}),
        );
    }

    it('move focus to the last and the first option of the dropdown', async () => {
        TestBed.configureTestingModule({providers: [provideTaiga()]});

        const fixture = TestBed.createComponent(Test);

        fixture.detectChanges();
        await fixture.whenStable();
        fixture.detectChanges();

        const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
        const options = Array.from(
            document.querySelectorAll<HTMLButtonElement>('button[tuiOption]'),
        );

        input.focus();
        options[1]?.focus();

        expect(document.activeElement === options[1]).toBe(true);

        press('End');

        expect(document.activeElement === options[2]).toBe(true);

        expect(fixture.componentInstance.value()).toBe('Second');

        press('Home');

        expect(document.activeElement === options[0]).toBe(true);
        expect(fixture.componentInstance.value()).toBe('Second');

        options[0]?.click();

        expect(fixture.componentInstance.value()).toBe('First');
    });
});
