import {Component, Directive, effect, inject} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '@demo/emulate/change-detection';
import {encapsulation} from '@demo/emulate/encapsulation';
import {MaskitoDirective} from '@maskito/angular';
import {maskitoTransform, type MaskitoOptions} from '@maskito/core';
import {maskitoNumber} from '@maskito/kit';
import {tuiAsControl, TuiControl} from '@taiga-ui/cdk';
import {tuiDirectiveBinding} from '@taiga-ui/cdk/utils/di';
import {TuiInputDirective, TuiTextfield, TuiWithInput} from '@taiga-ui/core';
import {TuiUnmaskHandler} from '@taiga-ui/kit';
import {tuiMaskito} from '@taiga-ui/kit/utils';

const NUMBER_MASK: MaskitoOptions = maskitoNumber({
    decimalSeparator: '.',
    thousandSeparator: ',',
    maximumFractionDigits: 2,
});

const unmaskNumber = (value: string): string => {
    const normalized = value.replace(/\s/g, '').replace(/,/g, '');

    if (!normalized || normalized === '.') {
        return '';
    }

    return String(Number(normalized));
};

@Directive({
    selector: 'input[tuiUnmaskNumberExample]',
    providers: [tuiAsControl(UnmaskNumberExampleDirective)],
    hostDirectives: [
        TuiWithInput,
        MaskitoDirective,
        {
            directive: TuiUnmaskHandler,
            inputs: ['tuiUnmaskHandler', 'maskito'],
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
    protected readonly maskito = tuiMaskito(this.options);

    protected readonly unmaskMaskitoBinding = tuiDirectiveBinding(
        TuiUnmaskHandler,
        'maskito',
        this.options,
    );

    protected readonly valueEffect = effect(() => {
        this.input.value.set(maskitoTransform(String(this.value() ?? ''), this.options));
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
