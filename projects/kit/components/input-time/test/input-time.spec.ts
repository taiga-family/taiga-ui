import {ChangeDetectionStrategy, Component, viewChild} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {TuiTime} from '@taiga-ui/cdk';
import {provideTaiga, TuiTextfieldComponent} from '@taiga-ui/core';
import {TuiInputTime, TuiInputTimeDirective, TuiUnfinishedValidator} from '@taiga-ui/kit';

describe('TuiInputTimeDirective', () => {
    @Component({
        imports: [ReactiveFormsModule, TuiInputTime, TuiUnfinishedValidator],
        template: `
            <tui-textfield>
                <input
                    tuiInputTime
                    tuiUnfinishedValidator
                    [accept]="accept"
                    [formControl]="control"
                />
            </tui-textfield>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {
        public accept = [0, 30].map((minute) => new TuiTime(14, minute));
        public control = new FormControl<TuiTime | null>(null);
        public readonly input = viewChild.required(TuiInputTimeDirective);
        public readonly field = viewChild.required(TuiTextfieldComponent);
    }

    it('commits on blur even before change detection runs', () => {
        TestBed.configureTestingModule({providers: [provideTaiga()]});
        const fixture = TestBed.createComponent(Test);
        const host = fixture.componentInstance;

        host.control = new FormControl<TuiTime | null>(null, {updateOn: 'blur'});
        fixture.detectChanges();

        const input: HTMLInputElement = fixture.nativeElement.querySelector('input');

        input.value = '14:25';
        input.dispatchEvent(new Event('input', {bubbles: true}));
        expect(host.control.value).toBeNull();
        host.input().onTouched();
        fixture.detectChanges();
        expect(host.control.value).toEqual(new TuiTime(14, 30));
    });

    it('clears unfinished validation when a partial time is erased', () => {
        TestBed.configureTestingModule({providers: [provideTaiga()]});
        const fixture = TestBed.createComponent(Test);
        const {control, field} = fixture.componentInstance;

        fixture.detectChanges();
        field().value.set('14:');
        fixture.detectChanges();
        expect(control.hasError('tuiUnfinished')).toBe(true);

        field().value.set('');
        fixture.detectChanges();
        expect(control.valid).toBe(true);
    });

    it('normalizes overflowing minutes without an accept list', () => {
        TestBed.configureTestingModule({providers: [provideTaiga()]});
        const fixture = TestBed.createComponent(Test);
        const host = fixture.componentInstance;

        host.accept = [];
        fixture.detectChanges();
        host.field().value.set('12:60');
        fixture.detectChanges();

        expect(host.control.value).toEqual(new TuiTime(13, 0));
        expect(host.field().value()).toBe('13:00');
    });

    it('normalizes textfield changes once and leaves silent form writes alone', () => {
        TestBed.configureTestingModule({providers: [provideTaiga()]});
        const fixture = TestBed.createComponent(Test);
        const {control, field} = fixture.componentInstance;
        const changes = jest.fn();

        fixture.detectChanges();
        control.valueChanges.subscribe(changes);
        control.setValue(new TuiTime(14, 10), {emitEvent: false});
        fixture.detectChanges();
        expect(control.pristine).toBe(true);
        expect(field().value()).toBe('14:10');

        field().value.set('14:25');
        fixture.detectChanges();
        expect(field().value()).toBe('14:30');
        expect(control.value).toEqual(new TuiTime(14, 30));
        expect(changes).toHaveBeenCalledTimes(1);
    });
});
