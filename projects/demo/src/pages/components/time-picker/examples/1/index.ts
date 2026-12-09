import {Component, signal} from '@angular/core';
import {changeDetection} from '@demo/emulate/change-detection';
import {TuiTime} from '@taiga-ui/cdk';
import {TuiTimePicker} from '@taiga-ui/experimental';
import {TuiBadge} from '@taiga-ui/kit';
import {TuiButton} from '@taiga-ui/core';

@Component({
    imports: [TuiTimePicker, TuiBadge, TuiButton],
    templateUrl: './index.html',
    changeDetection,
})
export default class Example {
    protected readonly value = signal(new TuiTime(14, 23));

    protected reset(): void {
        this.value.set(new TuiTime(14, 23));
    }
}
