import {ChangeDetectionStrategy, Component} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {tuiInjectIsDestroyed} from '@taiga-ui/cdk';

describe('tuiInjectIsDestroyed', () => {
    @Component({
        template: '',
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {
        public readonly isDestroyed = tuiInjectIsDestroyed();
    }

    it('returns false until the component is destroyed', () => {
        const fixture = TestBed.createComponent(Test);
        const {isDestroyed} = fixture.componentInstance;

        expect(isDestroyed()).toBe(false);

        fixture.destroy();

        expect(isDestroyed()).toBe(true);
    });

    it('tracks the lifetime of each component independently', () => {
        const first = TestBed.createComponent(Test);
        const second = TestBed.createComponent(Test);
        const firstDestroyed = first.componentInstance.isDestroyed;
        const secondDestroyed = second.componentInstance.isDestroyed;

        first.destroy();

        expect(firstDestroyed()).toBe(true);
        expect(secondDestroyed()).toBe(false);

        second.destroy();

        expect(secondDestroyed()).toBe(true);
    });
});
