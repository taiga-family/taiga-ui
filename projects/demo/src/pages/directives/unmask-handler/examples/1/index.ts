import {Component, Directive, effect, inject} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '@demo/emulate/change-detection';
import {encapsulation} from '@demo/emulate/encapsulation';
import {MaskitoDirective} from '@maskito/angular';
import {maskitoTransform, type MaskitoOptions} from '@maskito/core';
import {tuiAsControl, TuiControl} from '@taiga-ui/cdk';
import {tuiDirectiveBinding} from '@taiga-ui/cdk/utils/di';
import {TuiInputDirective, TuiTextfield, TuiWithInput} from '@taiga-ui/core';
import {TuiUnmaskHandler} from '@taiga-ui/kit';
import {tuiMaskito} from '@taiga-ui/kit/utils';

const PHONE_MASK: MaskitoOptions = {
    mask: [
        '+',
        '7',
        ' ',
        '(',
        /\d/,
        /\d/,
        /\d/,
        ')',
        ' ',
        /\d/,
        /\d/,
        /\d/,
        '-',
        /\d/,
        /\d/,
        /\d/,
        /\d/,
    ],
};

const unmaskDigits = (value: string): string => value.replace(/\D/g, '');

@Directive({
    selector: 'input[tuiUnmaskPhoneExample]',
    providers: [tuiAsControl(UnmaskPhoneExampleDirective)],
    hostDirectives: [
        TuiWithInput,
        MaskitoDirective,
        {
            directive: TuiUnmaskHandler,
            inputs: ['tuiUnmaskHandler', 'maskito'],
        },
    ],
    host: {
        type: 'tel',
        '[disabled]': 'disabled()',
        '(input)': 'onInput($any($event.target).value)',
    },
})
class UnmaskPhoneExampleDirective extends TuiControl<string> {
    private readonly input = inject(TuiInputDirective);
    protected readonly options = PHONE_MASK;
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
    imports: [ReactiveFormsModule, TuiTextfield, UnmaskPhoneExampleDirective],
    templateUrl: './index.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly control = new FormControl('79991234567', {nonNullable: true});
    protected readonly unmask = unmaskDigits;
}
