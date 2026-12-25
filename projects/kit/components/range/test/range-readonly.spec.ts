import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {type ComponentFixture, TestBed} from '@angular/core/testing';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {By} from '@angular/platform-browser';
import {provideTaiga} from '@taiga-ui/core';
import {TuiRange} from '@taiga-ui/kit';

describe('TuiRange read-only and disabled states', () => {
    @Component({
        imports: [ReactiveFormsModule, TuiRange],
        template: `
            <tui-range
                [formControl]="control"
                [readonly]="readonly()"
            />
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {
        public readonly control = new FormControl<[number, number]>([20, 80]);
        public readonly readonly = signal(false);
    }

    let fixture: ComponentFixture<Test>;
    let component: Test;
    let host: HTMLElement;
    let end: HTMLElement;

    beforeEach(() => {
        TestBed.configureTestingModule({imports: [Test], providers: [provideTaiga()]});
        fixture = TestBed.createComponent(Test);
        component = fixture.componentInstance;
        fixture.detectChanges();

        const range = fixture.debugElement.query(By.directive(TuiRange));

        host = range.nativeElement;
        end = range.injector.get(TuiRange).thumbs()[1];
        end.setPointerCapture = jest.fn();
        jest.spyOn(host, 'getBoundingClientRect').mockReturnValue({
            ...host.getBoundingClientRect(),
            left: 0,
            right: 100,
            width: 100,
        });
    });

    function press(target: HTMLElement): void {
        target.dispatchEvent(
            new KeyboardEvent('keydown', {key: 'ArrowLeft', bubbles: true}),
        );
    }

    function drag(clientX: number): void {
        ['pointerdown', 'pointermove', 'pointerup'].forEach((type) => {
            const event = new MouseEvent(type, {bubbles: true, clientX});

            Object.defineProperty(event, 'pointerId', {value: 1});
            end.dispatchEvent(event);
        });
    }

    it('arrow keys do not change a read-only value', () => {
        component.readonly.set(true);
        fixture.detectChanges();
        press(end);

        expect(component.control.value).toEqual([20, 80]);

        component.readonly.set(false);
        fixture.detectChanges();
        press(end);

        expect(component.control.value).toEqual([20, 79]);
    });

    it('dragging does not change a read-only value', () => {
        component.readonly.set(true);
        fixture.detectChanges();
        drag(60);

        expect(component.control.value).toEqual([20, 80]);

        component.readonly.set(false);
        fixture.detectChanges();
        drag(60);

        expect(component.control.value).toEqual([20, 60]);
    });

    it('arrow keys do not change a value disabled while the track is focused', () => {
        component.control.disable();
        press(host);

        expect(component.control.value).toEqual([20, 80]);
    });
});
