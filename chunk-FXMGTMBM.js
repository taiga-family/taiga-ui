import"./chunk-LQ6M4NCU.js";var i=`import {Component} from '@angular/core';
import {TuiDocTimeFormat} from '@demo/components/time-format';
import {changeDetection} from '@demo/emulate/change-detection';
import {TuiDemo} from '@demo/utils';
import {type MaskitoTimeMode} from '@maskito/kit';
import {TuiTimePicker} from '@taiga-ui/experimental';
import {TuiTimeFormat} from '@taiga-ui/kit';

@Component({
    imports: [TuiDemo, TuiDocTimeFormat, TuiTimeFormat, TuiTimePicker],
    templateUrl: './index.html',
    changeDetection,
})
export default class Page {
    protected readonly modeVariants: readonly MaskitoTimeMode[] = [
        'HH:MM',
        'HH',
        'HH:MM:SS',
        'HH:MM:SS.MSS',
        'MM:SS',
        'MM:SS.MSS',
        'SS.MSS',
    ];

    protected mode: MaskitoTimeMode = 'HH:MM';
}
`;export{i as default};
