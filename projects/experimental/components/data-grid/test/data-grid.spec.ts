import {Component} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {provideTaiga} from '@taiga-ui/core';
import {TuiDataGrid, TuiDataGridDirective} from '@taiga-ui/experimental';

@Component({
    imports: [
        // eslint-disable-next-line @taiga-ui/experience-next/short-tui-imports
        TuiDataGridDirective,
    ],
    template: `
        <div tuiDataGrid>
            @for (item of 'ABCDEFGH'; track item) {
                <button type="button">{{ item }}</button>
            }
        </div>
        <div tuiDataGrid>
            <button type="button">I</button>
            <button type="button">J</button>
        </div>
    `,
})
class TestGrids {}

describe('DataGrid', () => {
    it('moves vertically between month rows on the component host', () => {
        TestBed.configureTestingModule({providers: [provideTaiga()]});

        const fixture = TestBed.createComponent(TuiDataGrid);
        const grid: HTMLElement = fixture.nativeElement;

        fixture.componentRef.setInput('items', [
            'Jan',
            'Feb',
            'Mar',
            'Apr',
            'May',
            'Jun',
        ]);
        fixture.detectChanges();

        const months = grid.querySelectorAll('button');

        months.forEach((month, index) => {
            jest.spyOn(month, 'offsetTop', 'get').mockReturnValue(index < 3 ? 0 : 40);
        });
        months.item(1).focus();
        months
            .item(1)
            .dispatchEvent(
                new KeyboardEvent('keydown', {key: 'ArrowDown', bubbles: true}),
            );
        expect(document.activeElement?.textContent?.trim()).toBe('May');
        months
            .item(4)
            .dispatchEvent(new KeyboardEvent('keydown', {key: 'ArrowUp', bubbles: true}));
        expect(document.activeElement?.textContent?.trim()).toBe('Feb');
    });

    it.each([
        ['ltr', 'ArrowRight', 'ArrowLeft'],
        ['rtl', 'ArrowLeft', 'ArrowRight'],
    ])('moves horizontally in %s', (dir, next, previous) => {
        TestBed.configureTestingModule({providers: [provideTaiga()]});

        const fixture = TestBed.createComponent(TuiDataGrid);
        const grid: HTMLElement = fixture.nativeElement;

        fixture.componentRef.setInput('items', ['First', 'Second']);
        grid.dir = dir;
        fixture.detectChanges();

        const buttons = grid.querySelectorAll('button');
        const first = buttons.item(0);

        first.focus();
        first.dispatchEvent(new KeyboardEvent('keydown', {key: next, bubbles: true}));

        expect(document.activeElement).toBe(buttons.item(1));

        buttons
            .item(1)
            .dispatchEvent(new KeyboardEvent('keydown', {key: previous, bubbles: true}));

        expect(document.activeElement).toBe(first);
    });

    it.each([
        ['skips a disabled item horizontally', 'A', 'ArrowRight', 'C'],
        ['skips a disabled item vertically', 'A', 'ArrowDown', 'G'],
        ['clamps to the last item in a short row', 'F', 'ArrowDown', 'H'],
        ['stays at the end of a row', 'C', 'ArrowRight', 'C'],
        ['stays at the bottom of the grid', 'H', 'ArrowDown', 'H'],
    ])('%s', (_, from, key, to) => {
        TestBed.configureTestingModule({providers: [provideTaiga()]});

        const fixture = TestBed.createComponent(TuiDataGrid);
        const grid: HTMLElement = fixture.nativeElement;
        const items = Array.from('ABCDEFGH');

        fixture.componentRef.setInput('items', items);
        fixture.componentRef.setInput('disabledItemHandler', (item: string) =>
            ['B', 'D'].includes(item),
        );
        fixture.detectChanges();

        const buttons = grid.querySelectorAll('button');
        const current = buttons.item(items.indexOf(from));

        buttons.forEach((button, index) => {
            jest.spyOn(button, 'offsetTop', 'get').mockReturnValue(
                Math.floor(index / 3) * 40,
            );
        });
        current.focus();
        current.dispatchEvent(new KeyboardEvent('keydown', {key, bubbles: true}));

        expect(document.activeElement).toBe(buttons.item(items.indexOf(to)));
    });

    it('stays in the first row when moving down into a narrower grid', () => {
        TestBed.configureTestingModule({providers: [provideTaiga()]});

        const fixture = TestBed.createComponent(TestGrids);
        const host: HTMLElement = fixture.nativeElement;

        fixture.detectChanges();

        const buttons = host.querySelectorAll('button');

        jest.spyOn(buttons.item(9), 'offsetTop', 'get').mockReturnValue(40);
        buttons.item(7).focus();
        buttons
            .item(7)
            .dispatchEvent(
                new KeyboardEvent('keydown', {key: 'ArrowDown', bubbles: true}),
            );

        expect(document.activeElement).toBe(buttons.item(8));
    });

    it('uses the previous grid’s columns when moving up from a shorter grid', () => {
        TestBed.configureTestingModule({providers: [provideTaiga()]});

        const fixture = TestBed.createComponent(TestGrids);
        const host: HTMLElement = fixture.nativeElement;

        fixture.detectChanges();

        const buttons = host.querySelectorAll('button');

        buttons.forEach((button, index) => {
            jest.spyOn(button, 'offsetTop', 'get').mockReturnValue(
                Math.floor(index / 4) * 40,
            );
        });
        buttons.item(9).focus();
        buttons
            .item(9)
            .dispatchEvent(new KeyboardEvent('keydown', {key: 'ArrowUp', bubbles: true}));

        expect(document.activeElement?.textContent?.trim()).toBe('F');
    });
});
