import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {type ComponentFixture, TestBed} from '@angular/core/testing';
import {provideTaiga} from '@taiga-ui/core';
import {TuiPreview} from '@taiga-ui/kit';

describe('Preview arrow keys', () => {
    @Component({
        imports: [TuiPreview],
        template: `
            <tui-preview-pagination
                [length]="3"
                [(index)]="index"
            />
            <tui-preview-zoom />
            <textarea></textarea>
            <textarea readonly></textarea>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {
        public readonly index = signal(1);
    }

    let fixture: ComponentFixture<Test>;

    function press(selector: string, key: string): KeyboardEvent {
        const event = new KeyboardEvent('keydown', {
            key,
            bubbles: true,
            cancelable: true,
        });

        fixture.nativeElement.querySelector(selector).dispatchEvent(event);

        return event;
    }

    beforeEach(() => {
        TestBed.configureTestingModule({imports: [Test], providers: [provideTaiga()]});
        fixture = TestBed.createComponent(Test);
        fixture.detectChanges();
    });

    it.each([
        ['ArrowLeft', 0],
        ['ArrowRight', 2],
    ])('%s switches the page', (key, expected) => {
        expect(press('button', key).defaultPrevented).toBe(true);
        expect(fixture.componentInstance.index()).toBe(expected);
    });

    it.each(['input', 'textarea', 'textarea[readonly]'])(
        'are left to %s when it is focused',
        (selector) => {
            expect(press(selector, 'ArrowLeft').defaultPrevented).toBe(false);
            expect(fixture.componentInstance.index()).toBe(1);
            expect(press(selector, 'ArrowRight').defaultPrevented).toBe(false);
            expect(fixture.componentInstance.index()).toBe(1);
        },
    );
});
