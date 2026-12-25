import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {type ComponentFixture, TestBed} from '@angular/core/testing';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {By} from '@angular/platform-browser';
import {provideTaiga, type TuiKeySteps} from '@taiga-ui/core';
import {TuiRange} from '@taiga-ui/kit';

describe('TuiRange Home, End, PageUp and PageDown keys', () => {
    @Component({
        imports: [ReactiveFormsModule, TuiRange],
        template: `
            <tui-range
                [formControl]="control"
                [keySteps]="keySteps()"
                [limit]="limit()"
                [margin]="margin()"
                [max]="max()"
                [min]="min()"
                [readonly]="readonly()"
                [step]="step()"
            />
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {
        public readonly control = new FormControl<[number, number]>([40, 60]);
        public readonly keySteps = signal<TuiKeySteps | undefined>(undefined);
        public readonly limit = signal(Infinity);
        public readonly margin = signal(0);
        public readonly max = signal(100);
        public readonly min = signal(0);
        public readonly readonly = signal(false);
        public readonly step = signal(1);
    }

    let fixture: ComponentFixture<Test>;
    let component: Test;

    beforeEach(() => {
        TestBed.configureTestingModule({imports: [Test], providers: [provideTaiga()]});
        fixture = TestBed.createComponent(Test);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    function press(key: string, thumb: 'end' | 'host' | 'start'): KeyboardEvent {
        fixture.detectChanges();

        const {nativeElement, injector} = fixture.debugElement.query(
            By.directive(TuiRange),
        );

        const [start, end] = injector.get(TuiRange).thumbs();
        const target = {start, end, host: nativeElement}[thumb];
        const event = new KeyboardEvent('keydown', {
            key,
            bubbles: true,
            cancelable: true,
        });

        target.dispatchEvent(event);

        return event;
    }

    it.each([
        ['Home', 'start', [0, 60]],
        ['End', 'start', [60, 60]],
        ['PageDown', 'start', [30, 60]],
        ['PageUp', 'start', [50, 60]],
        ['Home', 'end', [40, 40]],
        ['End', 'end', [40, 100]],
        ['PageDown', 'end', [40, 50]],
        ['PageUp', 'end', [40, 70]],
    ] as const)('%s on the %s thumb', (key, thumb, expected) => {
        const event = press(key, thumb);

        expect(component.control.value).toEqual(expected);
        expect(event.defaultPrevented).toBe(true);
    });

    it('move the last active thumb when the track is focused', () => {
        press('Home', 'start');
        press('PageUp', 'host');

        expect(component.control.value).toEqual([10, 60]);
    });

    it('remember the active thumb even when it can not move', () => {
        component.control.setValue([0, 60]);
        press('Home', 'start');
        press('PageUp', 'host');

        expect(component.control.value).toEqual([10, 60]);
    });

    it('page keys stop at the edges and at the other thumb', () => {
        component.control.setValue([5, 12]);
        press('PageDown', 'start');

        expect(component.control.value).toEqual([0, 12]);

        press('PageUp', 'start');
        press('PageUp', 'start');

        expect(component.control.value).toEqual([12, 12]);
    });

    it('page keys move by at least one step', () => {
        component.step.set(20);
        press('PageUp', 'end');

        expect(component.control.value).toEqual([40, 80]);
    });

    it('respect non-zero min', () => {
        component.min.set(-100);
        press('PageDown', 'start');

        expect(component.control.value).toEqual([20, 60]);

        press('Home', 'start');

        expect(component.control.value).toEqual([-100, 60]);
    });

    it('stop at the closest value allowed by margin', () => {
        component.margin.set(10);
        press('Home', 'end');

        expect(component.control.value).toEqual([40, 50]);

        component.control.setValue([40, 60]);
        press('End', 'start');

        expect(component.control.value).toEqual([50, 60]);
    });

    it('stop at the farthest value allowed by limit', () => {
        component.limit.set(30);
        press('End', 'end');

        expect(component.control.value).toEqual([40, 70]);

        press('Home', 'start');

        expect(component.control.value).toEqual([40, 70]);
    });

    it('keep the value on a step when margin is not a multiple of it', () => {
        component.step.set(20);
        component.margin.set(30);
        component.control.setValue([20, 100]);
        press('Home', 'end');

        expect(component.control.value).toEqual([20, 60]);
    });

    it('never move in the opposite direction from a value between steps', () => {
        component.step.set(25);
        component.control.setValue([33, 40]);
        press('End', 'start');

        expect(component.control.value).toEqual([33, 40]);
    });

    it('page keys move by a tenth of the track with keySteps', () => {
        component.keySteps.set([
            [0, 0],
            [50, 100],
            [100, 1000],
        ]);
        component.control.setValue([0, 100]);
        press('PageUp', 'end');

        expect(component.control.value).toEqual([0, 280]);

        press('End', 'end');

        expect(component.control.value).toEqual([0, 1000]);
    });

    it.each(['Home', 'End', 'PageDown', 'PageUp'])(
        '%s does nothing when the control is read-only or disabled',
        (key) => {
            component.readonly.set(true);
            press(key, 'start');
            press(key, 'end');

            expect(component.control.value).toEqual([40, 60]);

            component.readonly.set(false);
            component.control.disable();
            press(key, 'host');

            expect(component.control.value).toEqual([40, 60]);
        },
    );

    it('reach the values allowed by margin and limit with a decimal step', () => {
        component.max.set(1);
        component.step.set(0.1);
        component.margin.set(0.2);
        component.control.setValue([0.1, 0.5]);
        press('Home', 'end');

        expect(component.control.value).toEqual([0.1, 0.3]);

        component.margin.set(0);
        component.limit.set(0.3);
        press('End', 'end');

        expect(component.control.value).toEqual([0.1, 0.4]);
    });

    it('end stops at the last full step like the native slider', () => {
        component.step.set(30);
        component.control.setValue([0, 60]);
        press('End', 'end');

        expect(component.control.value).toEqual([0, 90]);
    });

    it('do not emit when the thumb is already at the edge', () => {
        const spy = jest.fn();

        component.control.setValue([0, 100]);
        component.control.valueChanges.subscribe(spy);
        press('Home', 'start');
        press('End', 'end');

        expect(spy).not.toHaveBeenCalled();
    });
});
