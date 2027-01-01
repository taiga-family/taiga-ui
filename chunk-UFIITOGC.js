import"./chunk-LQ6M4NCU.js";var t=`import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {TuiDocAppearance} from '@demo/components/appearance';
import {TuiDocControl} from '@demo/components/control';
import {TuiDocTextfield} from '@demo/components/textfield';
import {TuiDocTimeFormat} from '@demo/components/time-format';
import {changeDetection} from '@demo/emulate/change-detection';
import {DemoRoute} from '@demo/routes';
import {TuiDemo} from '@demo/utils';
import {type MaskitoTimeMode} from '@maskito/kit';
import {TuiTime} from '@taiga-ui/cdk';
import {TuiInput} from '@taiga-ui/core';
import {TuiInputTime, TuiTimeFormat} from '@taiga-ui/kit';

@Component({
    imports: [
        ReactiveFormsModule,
        TuiDemo,
        TuiDocAppearance,
        TuiDocControl,
        TuiDocTextfield,
        TuiDocTimeFormat,
        TuiInput,
        TuiInputTime,
        TuiTimeFormat,
    ],
    templateUrl: './index.html',
    styleUrl: './index.css',
    changeDetection,
})
export default class PageComponent {
    protected readonly routes = DemoRoute;
    protected readonly control = new FormControl(null);

    protected readonly examples = [
        'Mode',
        '12-hour format',
        'Separators',
        'Form control validation',
        'Options',
        'Textfield customization',
        'Strict mode',
        'Dropdown with DataList',
        'Transformer',
        'Native picker',
        'Native picker with suggestions',
        'Experimental time picker',
    ];

    protected readonly modeVariants = [
        'HH:MM',
        'HH:MM AA', // TODO(v6): delete
        'HH:MM:SS',
        'HH:MM:SS AA', // TODO(v6): delete
        'HH:MM:SS.MSS',
        'HH:MM:SS.MSS AA', // TODO(v6): delete
        'MM:SS',
        'MM:SS.MSS',
        'SS.MSS',
    ] as const satisfies readonly MaskitoTimeMode[];

    protected readonly acceptVariants = [
        [],
        [12, 13, 14, 15, 16, 17, 18].map((x) => new TuiTime(x, 0)),
    ] as const satisfies ReadonlyArray<readonly TuiTime[]>;

    protected mode: MaskitoTimeMode = this.modeVariants[0];
    protected accept: readonly TuiTime[] = this.acceptVariants[0];
    protected prefix = '';
    protected postfix = '';
}
`;export{t as default};
