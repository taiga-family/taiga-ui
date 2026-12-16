import {
    ChangeDetectionStrategy,
    Component,
    Directive,
    ErrorHandler,
    input,
} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {NgControl} from '@angular/forms';
import {TuiErrorField} from '@taiga-ui/core/components/error';
import {provideEventPlugins} from '@taiga-ui/event-plugins';

const field = {errors: () => []};

@Directive({
    selector: '[formField]',
    providers: [{provide: NgControl, useExisting: TestFormField}],
})
class TestFormField {
    public readonly state = input.required<typeof field>({alias: 'formField'});
    public readonly field = (): typeof field => this.state();
}

@Component({
    imports: [TestFormField, TuiErrorField],
    template: '<tui-error id="error" [formField]="field" />',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
class Test {
    protected readonly field = field;
}

describe('TuiErrorField', () => {
    it('ignores validator events before the form field is bound', () => {
        const handleError = jest.fn();

        TestBed.configureTestingModule({
            providers: [
                provideEventPlugins(),
                {provide: ErrorHandler, useValue: {handleError}},
            ],
        });

        const fixture = TestBed.createComponent(Test);
        const validator = {control: {field: () => field}, id: ''};
        const event = new CustomEvent('tui-validator', {detail: validator});

        document.dispatchEvent(event);
        expect(validator.id).toBe('');

        fixture.detectChanges();

        document.dispatchEvent(event);
        expect(validator.id).toBe('error');
        expect(handleError).not.toHaveBeenCalled();
    });
});
