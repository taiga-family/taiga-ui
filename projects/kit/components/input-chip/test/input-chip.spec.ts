import {ChangeDetectionStrategy, Component} from '@angular/core';
import {type ComponentFixture, TestBed} from '@angular/core/testing';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {By} from '@angular/platform-browser';
import {TuiItem} from '@taiga-ui/cdk';
import {provideTaiga} from '@taiga-ui/core';
import {TuiInputChip, TuiInputChipDirective} from '@taiga-ui/kit';

describe('TuiInputChipDirective', () => {
    @Component({
        imports: [ReactiveFormsModule, TuiInputChip],
        template: `
            <tui-textfield multi>
                <input
                    tuiInputChip
                    [formControl]="control"
                />
            </tui-textfield>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {
        public readonly control = new FormControl<string[]>([]);
    }

    @Component({
        imports: [ReactiveFormsModule, TuiInputChip, TuiItem],
        template: `
            <tui-textfield multi>
                <input
                    tuiInputChip
                    [formControl]="control"
                />
                <tui-input-chip *tuiItem />
            </tui-textfield>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class TestChips {
        public readonly control = new FormControl(['First', 'Second', 'Third']);
    }

    let fixture: ComponentFixture<Test>;
    let directive: TuiInputChipDirective<unknown>;

    beforeEach(async () => {
        TestBed.configureTestingModule({
            imports: [Test, TestChips],
            providers: [provideTaiga()],
        });
        await TestBed.compileComponents();

        fixture = TestBed.createComponent(Test);
        fixture.detectChanges();

        directive = fixture.debugElement
            .query(By.directive(TuiInputChipDirective))
            .injector.get(TuiInputChipDirective);
    });

    it('does not mutate source value when unique is enabled', () => {
        const value = ['foo', 'bar', 'foo'];

        directive.setValue(value);

        expect(value).toEqual(['foo', 'bar', 'foo']);
    });

    describe('keyboard navigation between chips', () => {
        let chips: ComponentFixture<TestChips>;

        function press(key: string): void {
            document.activeElement?.dispatchEvent(
                new KeyboardEvent('keydown', {key, bubbles: true, cancelable: true}),
            );
        }

        function getFocused(): string | undefined {
            return document.activeElement?.querySelector('.t-text')?.textContent?.trim();
        }

        beforeEach(() => {
            chips = TestBed.createComponent(TestChips);
            chips.detectChanges();
        });

        afterEach(() => document.body.removeAttribute('dir'));

        it.each([
            {page: 'ltr', dir: 'ltr', next: 'ArrowRight', previous: 'ArrowLeft'},
            {page: 'ltr', dir: 'rtl', next: 'ArrowLeft', previous: 'ArrowRight'},
            {page: 'rtl', dir: 'ltr', next: 'ArrowRight', previous: 'ArrowLeft'},
        ])(
            'follows the visual direction in $dir inside $page',
            ({page, dir, next, previous}) => {
                document.body.dir = page;
                chips.nativeElement.dir = dir;
                chips.nativeElement.querySelector('input[tuiInputChip]').focus();

                press(next);

                expect(document.activeElement?.matches('input[tuiInputChip]')).toBe(true);

                press(previous);

                expect(getFocused()).toBe('Third');

                press(previous);

                expect(getFocused()).toBe('Second');

                press(next);

                expect(getFocused()).toBe('Third');
            },
        );

        it.each([
            ['ltr', 'ltr'],
            ['rtl', 'ltr'],
            ['ltr', 'rtl'],
        ])('focuses the last chip on Backspace in %s inside %s', (dir, page) => {
            document.body.dir = page;
            chips.nativeElement.dir = dir;
            chips.nativeElement.querySelector('input[tuiInputChip]').focus();

            press('Backspace');

            expect(getFocused()).toBe('Third');
        });
    });
});
