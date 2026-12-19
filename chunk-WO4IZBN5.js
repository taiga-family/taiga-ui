import"./chunk-LQ6M4NCU.js";var t=`import {Component, signal} from '@angular/core';
import {changeDetection} from '@demo/emulate/change-detection';
import {TuiTime} from '@taiga-ui/cdk';
import {TuiButton} from '@taiga-ui/core';
import {TuiTimePicker} from '@taiga-ui/experimental';
import {TuiBadge, tuiTimeFormatProvider} from '@taiga-ui/kit';

@Component({
    imports: [TuiBadge, TuiButton, TuiTimePicker],
    templateUrl: './index.html',
    changeDetection,
    providers: [tuiTimeFormatProvider({dayPeriod: ['AM', 'PM']})],
})
export default class Example {
    protected readonly value = signal(new TuiTime(14, 23));

    protected reset(): void {
        this.value.set(new TuiTime(14, 23));
    }
}
`;export{t as default};
