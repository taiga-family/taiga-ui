import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {TuiOnDestroy} from '@taiga-ui/cdk';

describe('TuiOnDestroy', () => {
    @Component({
        imports: [TuiOnDestroy],
        template: `
            @if (visible()) {
                <div (tuiOnDestroy)="onDestroy()"></div>
            }
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {
        public readonly visible = signal(true);
        public readonly onDestroy = jest.fn();
    }

    it('emits once when Angular destroys the view', () => {
        const fixture = TestBed.createComponent(Test);
        const {visible, onDestroy} = fixture.componentInstance;

        fixture.detectChanges();
        expect(onDestroy).not.toHaveBeenCalled();

        visible.set(false);
        fixture.detectChanges();
        expect(onDestroy).toHaveBeenCalledTimes(1);

        fixture.destroy();
        expect(onDestroy).toHaveBeenCalledTimes(1);
    });
});
