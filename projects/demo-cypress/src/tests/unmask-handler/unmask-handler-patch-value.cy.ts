import {
    ChangeDetectionStrategy,
    Component,
    Directive,
    effect,
    inject,
} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {MaskitoDirective} from '@maskito/angular';
import {type MaskitoOptions, maskitoTransform} from '@maskito/core';
import {tuiAsControl, TuiControl, tuiDirectiveBinding} from '@taiga-ui/cdk';
import {TuiInputDirective, TuiRoot, TuiTextfield, TuiWithInput} from '@taiga-ui/core';
import {tuiMaskito, TuiUnmaskHandler} from '@taiga-ui/kit';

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

const unmaskDigits = (value: string): string => value.replaceAll(/\D/g, '');

@Directive({
    selector: 'input[tuiUnmaskPhoneExample]',
    providers: [tuiAsControl(UnmaskPhoneExampleDirective)],
    hostDirectives: [
        TuiWithInput,
        MaskitoDirective,
        {
            directive: TuiUnmaskHandler,
            inputs: ['tuiUnmaskHandler'],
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

describe('UnmaskHandler | patchValue', () => {
    @Component({
        imports: [
            ReactiveFormsModule,
            TuiRoot,
            TuiTextfield,
            UnmaskPhoneExampleDirective,
        ],
        template: `
            <tui-root>
                <button
                    id="patch"
                    type="button"
                    (click)="control.patchValue('79995556677')"
                >
                    Patch
                </button>

                <tui-textfield>
                    <label tuiLabel>Phone</label>
                    <input
                        tuiUnmaskPhoneExample
                        [formControl]="control"
                        [tuiUnmaskHandler]="unmask"
                    />
                </tui-textfield>
            </tui-root>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Sandbox {
        protected readonly control = new FormControl('', {nonNullable: true});
        protected readonly unmask = unmaskDigits;
    }

    beforeEach(() => {
        cy.mount(Sandbox).then(({component}) => cy.wrap(component.control).as('control'));
        cy.get('input[tuiUnmaskPhoneExample]').as('input');
    });

    it('shows masked value after patchValue with unmasked string', () => {
        cy.get('#patch').click();
        cy.get('@input').should('have.value', '+7 (999) 555-6677');
        cy.get('@control').its('value').should('eq', '79995556677');
    });
});
