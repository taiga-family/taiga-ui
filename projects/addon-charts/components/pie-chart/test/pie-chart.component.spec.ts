import {Location} from '@angular/common';
import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {type ComponentFixture, TestBed} from '@angular/core/testing';
import {By} from '@angular/platform-browser';
import {WA_ANIMATION_FRAME} from '@ng-web-apis/common';
import {TuiChartHint, TuiPieChart} from '@taiga-ui/addon-charts';
import {
    provideTaiga,
    TUI_ANIMATIONS_SPEED,
    TuiHintDirective,
    TuiRoot,
} from '@taiga-ui/core';
import {TuiPageObject} from '@taiga-ui/testing';
import {NEVER} from 'rxjs';

describe('PieChart', () => {
    @Component({
        imports: [TuiChartHint, TuiPieChart, TuiRoot],
        template: `
            <tui-root>
                <tui-pie-chart
                    tuiHintAppearance="error"
                    tuiHintContent="Hint"
                    [value]="value()"
                    [(activeItemIndex)]="activeItemIndex"
                />
            </tui-root>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {
        public readonly value = signal([1, 2, 3]);
        public readonly activeItemIndex = signal(Number.NaN);
    }

    let fixture: ComponentFixture<Test>;
    let pageObject: TuiPageObject<Test>;

    beforeEach(async () => {
        TestBed.configureTestingModule({
            imports: [Test],
            providers: [
                provideTaiga(),
                {
                    provide: Location,
                    useValue: {path: () => ''},
                },
                {provide: TUI_ANIMATIONS_SPEED, useValue: 0},
                {provide: WA_ANIMATION_FRAME, useValue: NEVER},
            ],
        });
        await TestBed.compileComponents();
        fixture = TestBed.createComponent(Test);
        pageObject = new TuiPageObject(fixture);
        fixture.detectChanges();
    });

    it('has segment for each item in value', () => {
        expect(pageObject.getAllByAutomationId('tui-pie-chart__segment').length).toBe(3);
    });

    it('renders segments without animation frames when motion is reduced', async () => {
        await fixture.whenStable();

        const segments = pageObject.getAllByAutomationId('tui-pie-chart__segment');

        expect(segments).toHaveLength(3);

        for (const segment of segments) {
            expect(segment.nativeElement.getAttribute('d')).toContain('A 100 100');
        }
    });

    it('supports custom hint appearance', () => {
        const hint = fixture.debugElement
            .query(By.directive(TuiHintDirective))
            .injector.get(TuiHintDirective);

        expect(hint.appearance()).toBe('error');
    });

    it('scales hovered segment via CSS so the transition also works in Safari', () => {
        const [, segment] = pageObject.getAllByAutomationId('tui-pie-chart__segment');

        segment?.nativeElement.dispatchEvent(new Event('mouseover'));
        fixture.detectChanges();

        expect(segment?.nativeElement.style.transform).toBe('scale(1.15)');
        expect(segment?.nativeElement.hasAttribute('transform')).toBe(false);
    });

    it('restores the open pointer hint on blur', async () => {
        const [first, second] = pageObject.getAllByAutomationId('tui-pie-chart__segment');
        const hint = fixture.debugElement
            .query(By.directive(TuiHintDirective))
            .injector.get(TuiHintDirective);

        first?.nativeElement.dispatchEvent(new Event('mouseover'));
        fixture.detectChanges();
        hint.toggle(true);
        fixture.detectChanges();

        expect(document.querySelector('tui-hint')).not.toBeNull();

        second?.nativeElement.dispatchEvent(new Event('focus'));
        fixture.detectChanges();

        expect(document.querySelector('tui-hint')).toBeNull();

        second?.nativeElement.dispatchEvent(new Event('blur'));
        fixture.detectChanges();
        await fixture.whenStable();

        expect(document.querySelector('tui-hint')).not.toBeNull();
    });

    it('restores hover when the focused segment is removed without blur', () => {
        const [first, , last] = pageObject.getAllByAutomationId('tui-pie-chart__segment');

        last?.nativeElement.dispatchEvent(new Event('focus'));
        first?.nativeElement.dispatchEvent(new Event('mouseover'));
        fixture.detectChanges();

        expect(last?.nativeElement.style.transform).toBe('scale(1.15)');
        expect(first?.nativeElement.style.transform).toBe('');

        fixture.componentInstance.value.set([1, 2]);
        fixture.detectChanges();

        expect(first?.nativeElement.style.transform).toBe('scale(1.15)');
        expect(fixture.componentInstance.activeItemIndex()).toBe(0);

        const [, second] = pageObject.getAllByAutomationId('tui-pie-chart__segment');

        second?.nativeElement.dispatchEvent(new Event('mouseover'));
        fixture.detectChanges();

        expect(second?.nativeElement.style.transform).toBe('scale(1.15)');
    });

    it('keeps focus priority when the focused segment survives a value change', () => {
        const [first, second] = pageObject.getAllByAutomationId('tui-pie-chart__segment');

        second?.nativeElement.dispatchEvent(new Event('focus'));
        first?.nativeElement.dispatchEvent(new Event('mouseover'));

        fixture.componentInstance.value.set([2, 3]);
        fixture.detectChanges();

        expect(second?.nativeElement.style.transform).toBe('scale(1.15)');
        expect(first?.nativeElement.style.transform).toBe('');
    });

    it('clears stale focus and hover when all segments become hidden', () => {
        const [first, second] = pageObject.getAllByAutomationId('tui-pie-chart__segment');

        second?.nativeElement.dispatchEvent(new Event('focus'));
        first?.nativeElement.dispatchEvent(new Event('mouseover'));
        fixture.detectChanges();

        fixture.componentInstance.value.set([0, 0, 0]);
        fixture.detectChanges();

        expect(fixture.componentInstance.activeItemIndex()).toBe(-1);

        fixture.componentInstance.value.set([1, 2, 3]);
        fixture.detectChanges();

        first?.nativeElement.dispatchEvent(new Event('mouseover'));
        fixture.detectChanges();

        expect(first?.nativeElement.style.transform).toBe('scale(1.15)');
    });
});
