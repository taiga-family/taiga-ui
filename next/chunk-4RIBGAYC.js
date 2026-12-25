import"./chunk-LQ6M4NCU.js";var e=`import {Component} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '@demo/emulate/change-detection';
import {encapsulation} from '@demo/emulate/encapsulation';
import {TuiDay, TuiMonth, type TuiMonthRange} from '@taiga-ui/cdk';
import {TuiCalendar, TuiMonthPicker} from '@taiga-ui/experimental';
import {TuiInputMonth, TuiInputMonthRange} from '@taiga-ui/kit';
import {TuiForm} from '@taiga-ui/layout';

@Component({
    imports: [
        ReactiveFormsModule,
        TuiCalendar,
        TuiForm,
        TuiInputMonth,
        TuiInputMonthRange,
        TuiMonthPicker,
    ],
    templateUrl: './index.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly today = TuiDay.currentLocal();
    protected readonly min = this.today.append({month: -6});
    protected readonly max = this.today.append({month: 6});
    protected readonly form = new FormGroup({
        single: new FormControl(TuiMonth.currentLocal()),
        range: new FormControl<TuiMonthRange | null>(null),
    });
}
`;export{e as default};
