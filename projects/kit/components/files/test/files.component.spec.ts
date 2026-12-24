import {ChangeDetectionStrategy, Component} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {provideTaiga} from '@taiga-ui/core';
import {TuiFiles} from '@taiga-ui/kit';

describe('TuiFilesComponent', () => {
    @Component({
        imports: [TuiFiles],
        template: `
            <tui-files [max]="1">
                <div *tuiItem>First file</div>
                <div *tuiItem>Second file</div>
            </tui-files>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {}

    it('expands and collapses items beyond the display limit', () => {
        TestBed.configureTestingModule({imports: [Test], providers: [provideTaiga()]});

        const fixture = TestBed.createComponent(Test);
        const element: HTMLElement = fixture.nativeElement;

        fixture.detectChanges();

        const toggle = element.querySelector('button')!;
        const extra = element.querySelector('tui-expand')!;

        expect(extra.textContent).toContain('Second file');
        expect(extra.classList.contains('_expanded')).toBe(false);

        toggle.click();
        fixture.detectChanges();

        expect(extra.classList.contains('_expanded')).toBe(true);

        toggle.click();
        fixture.detectChanges();

        expect(extra.classList.contains('_expanded')).toBe(false);
    });
});
