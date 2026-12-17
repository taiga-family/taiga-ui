import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '@demo/emulate/change-detection';
import {TuiTime} from '@taiga-ui/cdk';
import {TuiTimePicker} from '@taiga-ui/experimental';
import {TuiInputTime} from '@taiga-ui/kit';

@Component({
    imports: [FormsModule, TuiInputTime, TuiTimePicker],
    templateUrl: './index.html',
    changeDetection,
})
export default class Example {
    protected value: TuiTime | null = new TuiTime(14, 30);
}
