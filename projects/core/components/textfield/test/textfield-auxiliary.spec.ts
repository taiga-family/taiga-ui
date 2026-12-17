import {
    ChangeDetectionStrategy,
    Component,
    Directive,
    signal,
    viewChild,
} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {TuiDay} from '@taiga-ui/cdk';
import {provideTaiga, TuiCalendar, tuiSyncAuxiliary, TuiTextfield} from '@taiga-ui/core';

describe('tuiSyncAuxiliary', () => {
    @Directive({selector: '[testSync]'})
    class TestSync {
        public readonly day = signal(new TuiDay(2026, 0, 1));
        public readonly onValue = jest.fn();
        public readonly onClick = jest.fn();
        public readonly calendar = tuiSyncAuxiliary(TuiCalendar, (calendar, listen) => {
            listen(calendar.value, this.onValue);
            listen(calendar.dayClick, this.onClick);
            calendar.value.set(this.day());
        });
    }

    @Component({
        imports: [TestSync, TuiCalendar, TuiTextfield],
        template: `
            <tui-textfield>
                <input testSync />
                @for (id of calendars(); track id) {
                    <tui-calendar />
                }
            </tui-textfield>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {
        public readonly calendars = signal<readonly number[]>([]);
        public readonly sync = viewChild.required(TestSync);
    }

    it('ignores setup writes and cleans up both listeners on auxiliary replacement', () => {
        TestBed.configureTestingModule({providers: [provideTaiga()]});
        const fixture = TestBed.createComponent(Test);
        const {calendars, sync} = fixture.componentInstance;

        fixture.detectChanges();
        const {calendar, day, onValue, onClick} = sync();

        expect(calendar()).toBeNull();
        calendars.set([1]);
        fixture.detectChanges();
        const first = calendar()!;

        day.set(new TuiDay(2026, 1, 1));
        fixture.detectChanges();
        expect(first.value()).toBe(day());
        expect(onValue).not.toHaveBeenCalled();

        calendars.set([2, 1]);
        fixture.detectChanges();
        const selected = new TuiDay(2026, 1, 2);

        first.onDayClick(selected);
        expect(onValue).not.toHaveBeenCalled();
        expect(onClick).not.toHaveBeenCalled();
        calendar()!.onDayClick(selected);
        expect(onValue).toHaveBeenCalledTimes(1);
        expect(onClick).toHaveBeenCalledTimes(1);
    });
});
