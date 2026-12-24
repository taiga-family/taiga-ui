import {ChangeDetectionStrategy, Component, signal, viewChild} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {By} from '@angular/platform-browser';
import {type MaskitoTimeMode} from '@maskito/kit';
import {TuiDay, TuiTime} from '@taiga-ui/cdk';
import {
    AbstractTuiCalendar,
    provideTaiga,
    TuiRoot,
    TuiTextfieldComponent,
} from '@taiga-ui/core';
import {TuiCalendar, TuiScrollWheel, TuiTimePicker} from '@taiga-ui/experimental';
import {TuiInputDateTime, TuiInputTime, tuiTimeFormatProvider} from '@taiga-ui/kit';

describe('TuiTimePicker', () => {
    const scrollTo = HTMLElement.prototype.scrollTo;
    const selectedItem = By.css(
        'tui-scroll-wheel span:not([aria-hidden], [aria-hidden] *)',
    );

    beforeAll(() => {
        HTMLElement.prototype.scrollTo = jest.fn();
    });

    afterAll(() => {
        HTMLElement.prototype.scrollTo = scrollTo;
    });

    beforeEach(() => {
        TestBed.configureTestingModule({providers: [provideTaiga()]});
    });

    it('keeps the standalone mode and value without a textfield', () => {
        const fixture = TestBed.createComponent(TuiTimePicker);
        const time = new TuiTime(14, 30, 25);

        fixture.componentRef.setInput('value', time);
        fixture.componentRef.setInput('mode', 'HH:MM:SS');
        fixture.detectChanges();
        expect(fixture.componentInstance.value()).toBe(time);
        expect(fixture.debugElement.queryAll(By.css('tui-scroll-wheel'))).toHaveLength(3);

        const changes = jest.fn();

        fixture.componentInstance.value.subscribe(changes);
        fixture.debugElement.query(selectedItem).nativeElement.click();
        expect(changes).toHaveBeenCalledWith(time);
        expect(changes).toHaveBeenCalledTimes(1);
    });

    describe('InputTime', () => {
        @Component({
            imports: [ReactiveFormsModule, TuiInputTime, TuiRoot, TuiTimePicker],
            template: `
                <tui-root>
                    <tui-textfield [open]="true">
                        <input
                            tuiInputTime
                            [accept]="accept"
                            [formControl]="control"
                            [mode]="mode"
                        />
                        <tui-time-picker *tuiDropdown />
                    </tui-textfield>
                </tui-root>
            `,
            changeDetection: ChangeDetectionStrategy.OnPush,
        })
        class Test {
            public readonly control = new FormControl<TuiTime | null>(null);
            public readonly picker = viewChild.required(TuiTimePicker);
            public readonly field = viewChild.required(TuiTextfieldComponent);
            public accept: readonly TuiTime[] = [];
            public mode: MaskitoTimeMode = 'HH:MM';
        }

        it('commits midnight once when clicking the selected hour in an empty input', () => {
            const fixture = TestBed.createComponent(Test);
            const {control, field} = fixture.componentInstance;
            const changes = jest.fn();

            control.valueChanges.subscribe(changes);
            fixture.detectChanges();
            expect(control.value).toBeNull();

            const selected = fixture.debugElement.query(selectedItem);

            selected.nativeElement.click();
            fixture.detectChanges();
            expect(control.value).toEqual(new TuiTime(0, 0));
            expect(field().value()).toBe('00:00');

            selected.nativeElement.click();
            fixture.detectChanges();
            expect(changes).toHaveBeenCalledTimes(1);
        });

        it('sets an empty input once per wheel change and follows silent form writes', () => {
            const fixture = TestBed.createComponent(Test);
            const {control, picker, field} = fixture.componentInstance;
            const changes = jest.fn();

            fixture.detectChanges();
            control.valueChanges.subscribe(changes);
            const hours = fixture.debugElement.query(By.directive(TuiScrollWheel));

            hours.injector.get(TuiScrollWheel).index.set(14);
            fixture.detectChanges();
            expect(field().value()).toBe('14:00');
            expect(control.value).toEqual(new TuiTime(14, 0));
            expect(control.value).toBe(picker().value());
            expect(changes).toHaveBeenCalledTimes(1);

            control.setValue(new TuiTime(9, 25), {emitEvent: false});
            fixture.detectChanges();
            expect(picker().value()).toEqual(control.value);
            expect(changes).toHaveBeenCalledTimes(1);
        });

        it('inherits the mode and reflects the nearest accepted time', () => {
            const fixture = TestBed.createComponent(Test);
            const host = fixture.componentInstance;

            host.mode = 'HH:MM:SS';
            host.accept = [new TuiTime(14, 30, 15)];
            fixture.detectChanges();
            expect(host.picker().mode()).toBe('HH:MM:SS');

            host.picker().value.set(new TuiTime(14, 25));
            fixture.detectChanges();
            expect(host.control.value).toEqual(host.accept[0]);
            expect(host.picker().value()).toEqual(host.accept[0]);
            expect(host.field().value()).toBe('14:30:15');
        });
    });

    describe('InputDateTime', () => {
        const day = new TuiDay(2020, 8, 20);

        @Component({
            imports: [
                ReactiveFormsModule,
                TuiCalendar,
                TuiInputDateTime,
                TuiRoot,
                TuiTimePicker,
            ],
            template: `
                <tui-root>
                    <tui-textfield [(open)]="open">
                        <input
                            tuiInputDateTime
                            [formControl]="control"
                            [max]="max"
                            [min]="min"
                        />
                        <section *tuiDropdown>
                            <tui-calendar new />
                            @if (withPicker) {
                                <tui-time-picker />
                            }
                        </section>
                    </tui-textfield>
                </tui-root>
            `,
            changeDetection: ChangeDetectionStrategy.OnPush,
        })
        class Test {
            public readonly control = new FormControl<
                readonly [TuiDay, TuiTime | null] | null
            >(null);

            public readonly open = signal(true);
            public readonly calendar = viewChild.required(AbstractTuiCalendar);
            public readonly picker = viewChild.required(TuiTimePicker);
            public readonly field = viewChild.required(TuiTextfieldComponent);
            public withPicker = true;
            public min: readonly [TuiDay, TuiTime] | null = null;
            public max: readonly [TuiDay, TuiTime] | null = null;
        }

        it('keeps the dropdown open to pick a time after selecting a date', () => {
            const fixture = TestBed.createComponent(Test);
            const {calendar, control, open, picker} = fixture.componentInstance;
            const time = new TuiTime(14, 30);

            fixture.detectChanges();
            calendar().value.set(day);
            fixture.detectChanges();
            expect(open()).toBe(true);
            expect(control.value).toEqual([day, null]);

            picker().value.set(time);
            fixture.detectChanges();
            expect(control.value).toEqual([day, time]);
        });

        it('confirms midnight by clicking the selected minute after choosing a date', () => {
            const fixture = TestBed.createComponent(Test);
            const {calendar, control} = fixture.componentInstance;

            fixture.detectChanges();
            calendar().value.set(day);
            fixture.detectChanges();
            expect(control.value).toEqual([day, null]);

            fixture.debugElement.queryAll(selectedItem)[1]?.nativeElement.click();
            fixture.detectChanges();
            expect(control.value).toEqual([day, new TuiTime(0, 0)]);
        });

        it('closes the dropdown after selecting a date without a time picker', () => {
            const fixture = TestBed.createComponent(Test);
            const host = fixture.componentInstance;

            host.withPicker = false;
            fixture.detectChanges();
            host.calendar().value.set(day);
            fixture.detectChanges();
            expect(host.open()).toBe(false);
            expect(host.control.value).toEqual([day, null]);
        });

        it('updates the wheel when changing the date clamps an existing time', () => {
            const fixture = TestBed.createComponent(Test);
            const host = fixture.componentInstance;

            host.min = [day, new TuiTime(9, 30)];
            host.control.setValue([day.append({day: 1}), new TuiTime(8, 0)]);
            fixture.detectChanges();
            host.calendar().value.set(day);
            fixture.detectChanges();
            expect(host.control.value).toEqual(host.min);
            expect(host.picker().value()).toEqual(host.min[1]);
            expect(host.field().value()).toBe('20.09.2020, 09:30');
        });

        it('ignores empty and partial dates in both directions with dotted times', () => {
            TestBed.configureTestingModule({
                providers: [tuiTimeFormatProvider({separators: ['.']})],
            });
            const fixture = TestBed.createComponent(Test);
            const {control, picker, field} = fixture.componentInstance;

            fixture.detectChanges();
            picker().value.set(new TuiTime(14, 0));
            fixture.detectChanges();
            expect(field().value()).toBe('');
            expect(control.value).toBeNull();

            field().value.set('12.05');
            fixture.detectChanges();
            expect(picker().value()).toEqual(new TuiTime(14, 0));
            picker().value.set(new TuiTime(15, 0));
            fixture.detectChanges();
            expect(field().value()).toBe('12.05');
            expect(control.value).toBeNull();

            field().value.set('20.09.2020, 12.05');
            fixture.detectChanges();
            expect(picker().value()).toEqual(new TuiTime(12, 5));
        });

        it.each(['20.09.2020', '20.09.2020, 12:'])('sets a time with "%s"', (value) => {
            const fixture = TestBed.createComponent(Test);
            const {control, picker, field} = fixture.componentInstance;

            fixture.detectChanges();
            field().value.set(value);
            fixture.detectChanges();
            picker().value.set(new TuiTime(14, 0));
            fixture.detectChanges();
            expect(control.value).toEqual([day, new TuiTime(14, 0)]);
            expect(field().value()).toBe('20.09.2020, 14:00');
        });

        it('clamps on boundary dates without emitting the same time twice', () => {
            const fixture = TestBed.createComponent(Test);
            const host = fixture.componentInstance;
            const changes = jest.fn();

            host.min = [day, new TuiTime(9, 30)];
            host.max = [day, new TuiTime(17, 30)];
            host.control.setValue([day, null]);
            fixture.detectChanges();
            host.control.valueChanges.subscribe(changes);
            host.picker().value.set(new TuiTime(8, 0));
            fixture.detectChanges();
            expect(host.control.value).toEqual(host.min);
            expect(host.picker().value()).toEqual(host.min[1]);

            host.picker().value.set(new TuiTime(18, 0));
            fixture.detectChanges();
            expect(host.control.value).toEqual(host.max);

            const hours = fixture.debugElement.query(By.directive(TuiScrollWheel));
            const {index} = hours.injector.get(TuiScrollWheel);

            index.set(1);
            fixture.detectChanges();
            const selected = hours.query(selectedItem);

            expect(host.picker().value()).toEqual(host.max[1]);
            expect(selected.nativeElement.textContent.trim()).toBe('17');
            expect(host.field().value()).toBe('20.09.2020, 17:30');
            expect(changes).toHaveBeenCalledTimes(2);

            index.set(0);
            fixture.detectChanges();
            expect(host.control.value).toEqual([day, new TuiTime(16, 30)]);
        });
    });
});
