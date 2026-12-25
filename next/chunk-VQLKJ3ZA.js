import"./chunk-LQ6M4NCU.js";var m=`import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '@demo/emulate/change-detection';
import {TuiTime} from '@taiga-ui/cdk';
import {TuiTimePicker} from '@taiga-ui/experimental';
import {TuiInputTime, TuiTimeFormat} from '@taiga-ui/kit';

@Component({
    imports: [FormsModule, TuiInputTime, TuiTimeFormat, TuiTimePicker],
    templateUrl: './index.html',
    changeDetection,
})
export default class Example {
    protected value: TuiTime | null = new TuiTime(14, 30);
}
`;export{m as default};
