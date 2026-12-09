import {Component, Directive, effect, inject} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '@demo/emulate/change-detection';
import {encapsulation} from '@demo/emulate/encapsulation';
import {MaskitoDirective} from '@maskito/angular';
import {type MaskitoOptions, maskitoTransform} from '@maskito/core';
import {maskitoNumber} from '@maskito/kit';
import {tuiAsControl, TuiControl, tuiDirectiveBinding} from '@taiga-ui/cdk';
import {TuiInputDirective, TuiTextfield, TuiWithInput} from '@taiga-ui/core';
import {tuiMaskito, TuiUnmaskHandler} from '@taiga-ui/kit';

const NUMBER_MASK: MaskitoOptions = maskitoNumber({
    decimalSeparator: '.',
    thousandSeparator: ',',
    maximumFractionDigits: 2,
});

const unmaskNumber = (value: string): string => {
    const normalized = value.replaceAll(/\s/g, '').replaceAll(',', '');

    return !normalized || normalized === '.' ? '' : String(Number(normalized));
};

@Directive({
    selector: 'input[tuiUnmaskNumberExample]',
    providers: [tuiAsControl(UnmaskNumberExampleDirective)],
    hostDirectives: [
        TuiWithInput,
        MaskitoDirective,
        {
            directive: TuiUnmaskHandler,
            inputs: ['tuiUnmaskHandler'],
        },
    ],
    host: {
        inputmode: 'decimal',
        '[disabled]': 'disabled()',
        '(input)': 'onInput($any($event.target).value)',
    },
})
class UnmaskNumberExampleDirective extends TuiControl<string> {
    private readonly input = inject(TuiInputDirective);

    protected readonly options = NUMBER_MASK;
    protected readonly mask = tuiMaskito(this.options);

    protected readonly unmaskMaskitoBinding = tuiDirectiveBinding(
        TuiUnmaskHandler,
        'maskito',
        this.options,
    );

    protected readonly valueEffect = effect(() => {
        this.input.value.set(maskitoTransform(this.value() ?? '', this.options));
    });

    protected onInput(value: string): void {
        this.onChange(value);
    }
}

@Component({
    imports: [ReactiveFormsModule, TuiTextfield, UnmaskNumberExampleDirective],
    templateUrl: './index.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly control = new FormControl('12345.6', {nonNullable: true});
    protected readonly unmask = unmaskNumber;

    protected get numericValue(): number | null {
        const value = this.control.value;

        return value ? Number(value) : null;
    }
}
