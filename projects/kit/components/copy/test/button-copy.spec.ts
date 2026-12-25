import {Clipboard} from '@angular/cdk/clipboard';
import {ChangeDetectionStrategy, Component} from '@angular/core';
import {type ComponentFixture, TestBed} from '@angular/core/testing';
import {provideTaiga} from '@taiga-ui/core';
import {TuiCopy} from '@taiga-ui/kit';

describe('ButtonCopy', () => {
    @Component({
        imports: [TuiCopy],
        template: `
            <button tuiButtonCopy="Value">
                <strong>Name</strong>
            </button>
            <p>Outside</p>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {}

    let fixture: ComponentFixture<Test>;
    let copy: jest.SpyInstance;

    function click(selector: string): void {
        fixture.nativeElement.querySelector(selector).click();
        fixture.detectChanges();
    }

    beforeEach(() => {
        TestBed.configureTestingModule({imports: [Test], providers: [provideTaiga()]});
        copy = jest.spyOn(TestBed.inject(Clipboard), 'copy').mockReturnValue(true);
        fixture = TestBed.createComponent(Test);
        fixture.detectChanges();
    });

    it.each(['button', 'strong'])('copies the value on click on %s', (selector) => {
        click(selector);

        expect(copy.mock.calls).toEqual([['Value']]);
        expect(fixture.nativeElement.querySelector('strong')).toBeNull();
    });

    it('is reset by a click outside', () => {
        click('button');
        click('p');

        expect(copy).toHaveBeenCalledTimes(1);
        expect(fixture.nativeElement.querySelector('strong')).not.toBeNull();
    });
});
