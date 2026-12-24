import {type ComponentFixture, TestBed} from '@angular/core/testing';
import {By} from '@angular/platform-browser';
import {provideTaiga, TuiRoot} from '@taiga-ui/core';
import {
    TuiDataGridDirective,
    type TuiEmoji,
    TuiEmojiPicker,
} from '@taiga-ui/experimental';

describe('EmojiPicker', () => {
    let fixture: ComponentFixture<TuiEmojiPicker>;

    const first = Array.from({length: 5}, (_, index) => ({
        group: 'First',
        label: String(index),
        unicode: String(index),
    }));

    const second = first.slice(0, 3).map((item) => ({...item, group: 'Second'}));

    beforeEach(() => {
        TestBed.configureTestingModule({providers: [provideTaiga()]});
        TestBed.createComponent(TuiRoot).detectChanges();
        fixture = TestBed.createComponent(TuiEmojiPicker);
    });

    function render(emojis: readonly TuiEmoji[]): void {
        fixture.componentRef.setInput('emojis', emojis);
        fixture.detectChanges();
    }

    function intersect(index: number, isIntersecting: boolean): void {
        const groups = fixture.debugElement.queryAll(By.css('fieldset'));

        groups[index]?.triggerEventHandler('waIntersectionObservee', [{isIntersecting}]);
        fixture.detectChanges();
    }

    it('keeps group order, skips components and places ungrouped items last', () => {
        render([
            {unicode: 'A', label: 'Other'},
            ...second,
            {unicode: 'B', label: 'Component', group: 2},
            {unicode: '😀', label: 'Smile', group: 0},
            ...first,
        ]);

        expect(
            fixture.debugElement
                .queryAll(By.css('legend'))
                .map(({nativeElement}) => nativeElement.textContent.trim()),
        ).toEqual(['Second', 'Smileys & Emotion', 'First', '']);
    });

    it('renders adjacent groups while reporting only observed visibility', () => {
        render([...first, ...second, {unicode: 'A', label: 'Other', group: 'Third'}]);
        const group = fixture.debugElement.query(By.css('fieldset')).nativeElement;

        expect(group.querySelectorAll('button')).toHaveLength(first.length);
        intersect(0, true);
        expect(group.hasAttribute('data-placeholder')).toBe(false);

        const visible = fixture.componentInstance.visible();

        expect(visible.get('First')).toBe(true);
        expect(fixture.debugElement.queryAll(By.css('button'))).toHaveLength(8);
        intersect(0, false);
        expect(group.getAttribute('data-placeholder')).toBe(
            '\u00A0'.repeat(first.length),
        );
        expect(fixture.componentInstance.visible().get('First')).toBe(false);
        expect(visible.get('First')).toBe(true);
        expect(fixture.debugElement.queryAll(By.css('button'))).toHaveLength(0);
    });

    it('emits the selected item', () => {
        const selected: TuiEmoji[] = [];

        fixture.componentInstance.emoji.subscribe((item) => selected.push(item));
        render(first);
        intersect(0, true);
        fixture.debugElement.query(By.css('button')).nativeElement.click();

        expect(selected).toEqual([first[0]]);
    });

    function press(key: string): void {
        document.activeElement?.dispatchEvent(
            new KeyboardEvent('keydown', {key, bubbles: true}),
        );
    }

    it('keeps horizontal navigation left to right inside an RTL picker', () => {
        fixture.nativeElement.dir = 'rtl';
        render(first);

        const [left, right] = fixture.debugElement.queryAll(By.css('button'));

        expect(left?.nativeElement.closest('[dir]').dir).toBe('ltr');
        left?.nativeElement.focus();
        press('ArrowRight');
        expect(document.activeElement === right?.nativeElement).toBe(true);
        press('ArrowLeft');
        expect(document.activeElement === left?.nativeElement).toBe(true);
    });

    it('skips empty groups in both directions', () => {
        render(first.map((item) => ({...item, group: item.label})));
        intersect(0, true);
        intersect(4, true);

        const groups = fixture.debugElement.queryAll(By.css('fieldset'));
        const before = groups[1]?.query(By.css('button')).nativeElement;
        const after = groups[3]?.query(By.css('button')).nativeElement;

        expect(groups[2]?.query(By.css('button'))).toBeNull();
        before.focus();
        press('ArrowDown');
        expect(document.activeElement === after).toBe(true);
        press('ArrowUp');
        expect(document.activeElement === before).toBe(true);
    });

    it('preserves the column across groups and clamps to the last button of a short row', () => {
        render([...first, ...second]);
        intersect(0, true);

        const buttons = fixture.debugElement.queryAll(By.css('button'));
        const grids = fixture.debugElement.queryAll(By.directive(TuiDataGridDirective));

        for (const grid of grids) {
            grid.queryAll(By.css('button')).forEach(({nativeElement}, index) => {
                jest.spyOn(nativeElement, 'offsetTop', 'get').mockReturnValue(
                    Math.floor(index / 3) * 32,
                );
            });
        }

        buttons[2]?.nativeElement.focus();
        press('ArrowRight');
        expect(document.activeElement).toBe(buttons[2]?.nativeElement);
        press('ArrowDown');
        expect(document.activeElement).toBe(buttons[4]?.nativeElement);
        press('ArrowDown');
        expect(document.activeElement).toBe(buttons[6]?.nativeElement);
        press('ArrowUp');
        expect(document.activeElement).toBe(buttons[4]?.nativeElement);
    });
});
