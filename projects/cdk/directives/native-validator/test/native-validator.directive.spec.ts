import {ChangeDetectionStrategy, Component} from '@angular/core';
import {type ComponentFixture, TestBed} from '@angular/core/testing';
import {FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {TuiNativeValidator} from '@taiga-ui/cdk';
import {provideTaiga, TuiError} from '@taiga-ui/core';

describe('TuiNativeValidator directive', () => {
    @Component({
        imports: [ReactiveFormsModule, TuiError, TuiNativeValidator],
        template: `
            <input
                aria-describedby="name-hint"
                id="name"
                tuiNativeValidator
                [formControl]="name"
            />
            <small id="name-hint">Lowercase letters only</small>
            <tui-error
                id="name-error"
                [formControl]="name"
            />

            <input
                aria-describedby="city-hint"
                id="city"
                tuiNativeValidator
                [formControl]="city"
            />
            <small id="city-hint">As written on your ID</small>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {
        public readonly name = new FormControl('', Validators.required);
        public readonly city = new FormControl('', Validators.required);
    }

    let fixture: ComponentFixture<Test>;

    function invalidate(id: string, control: FormControl): HTMLInputElement {
        const input: HTMLInputElement = fixture.nativeElement.querySelector(`#${id}`);

        control.markAsTouched();
        input.dispatchEvent(new FocusEvent('focusout'));

        return input;
    }

    beforeEach(async () => {
        TestBed.configureTestingModule({
            imports: [Test],
            providers: [provideTaiga()],
        });
        await TestBed.compileComponents();
        fixture = TestBed.createComponent(Test);
        fixture.detectChanges();
    });

    it('adds the error id before the ids already in aria-describedby', () => {
        const input = invalidate('name', fixture.componentInstance.name);

        expect(input.getAttribute('aria-describedby')).toBe('name-error name-hint');
    });

    it('keeps aria-describedby when no tui-error answers', () => {
        const input = invalidate('city', fixture.componentInstance.city);

        expect(input.getAttribute('aria-describedby')).toBe('city-hint');
    });
});
