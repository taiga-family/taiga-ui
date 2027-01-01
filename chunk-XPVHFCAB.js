import"./chunk-LQ6M4NCU.js";var e=`import {Component} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '@demo/emulate/change-detection';
import {type TuiCard, TuiInputCardGroup} from '@taiga-ui/addon-commerce';
import {TuiInput} from '@taiga-ui/core';
import {TuiForm} from '@taiga-ui/layout';

@Component({
    imports: [ReactiveFormsModule, TuiForm, TuiInput, TuiInputCardGroup],
    templateUrl: './index.html',
    changeDetection,
})
export default class Example {
    protected readonly form = new FormGroup({
        card: new FormControl<TuiCard | null>(null),
        cardholder: new FormControl(''),
    });
}
`;export{e as default};
