import"./chunk-LQ6M4NCU.js";var t=`import {Component, inject} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {TuiDocAppearance} from '@demo/components/appearance';
import {TuiDocControl} from '@demo/components/control';
import {TuiDocDropdown} from '@demo/components/dropdown';
import {TuiDocIcons} from '@demo/components/icons';
import {TuiDocTextfield} from '@demo/components/textfield';
import {TuiDocTimeFormat} from '@demo/components/time-format';
import {changeDetection} from '@demo/emulate/change-detection';
import {DemoRoute} from '@demo/routes';
import {TuiDemo} from '@demo/utils';
import {type MaskitoTimeMode} from '@maskito/kit';
import {WA_IS_MOBILE} from '@ng-web-apis/platform';
import {TUI_FIRST_DAY, TUI_LAST_DAY, TuiDay, TuiTime} from '@taiga-ui/cdk';
import {TuiDropdown} from '@taiga-ui/core';
import {TuiInputDateTime, TuiTimeFormat} from '@taiga-ui/kit';

@Component({
    imports: [
        ReactiveFormsModule,
        TuiDemo,
        TuiDocAppearance,
        TuiDocControl,
        TuiDocDropdown,
        TuiDocIcons,
        TuiDocTextfield,
        TuiDocTimeFormat,
        TuiDropdown,
        TuiInputDateTime,
        TuiTimeFormat,
    ],
    templateUrl: './index.html',
    styleUrl: './index.css',
    changeDetection,
})
export default class Example {
    protected readonly routes = DemoRoute;
    protected readonly isMobile = inject(WA_IS_MOBILE);
    protected readonly control = new FormControl();

    public readonly examples = [
        'Basic',
        'Calendar customization',
        'Custom dropdown',
        'Validation',
        'Value transformer',
        'Date format',
        'Time format',
        'Mobile',
        'Limits',
        'Datalist',
        'New calendar and time picker',
    ];

    protected readonly dates = [
        TUI_FIRST_DAY,
        TuiDay.currentLocal(),
        TuiDay.currentLocal().append({year: 1, month: 1}),
        TuiDay.currentLocal().append({year: -1, month: -1}),
        [TuiDay.currentLocal().append({day: 1}), new TuiTime(12, 34)],
        TUI_LAST_DAY,
    ] as const satisfies ReadonlyArray<TuiDay | readonly [TuiDay, TuiTime]>;

    protected readonly timeModeVariants = [
        'HH:MM',
        'HH:MM AA',
        'HH:MM:SS',
        'HH:MM:SS AA',
        'HH:MM:SS.MSS',
        'HH:MM:SS.MSS AA',
    ] as const satisfies readonly MaskitoTimeMode[];

    protected min: TuiDay | readonly [TuiDay, TuiTime] | null = this.dates[0];
    protected max = this.dates[this.dates.length - 1] ?? null;
    protected timeMode: MaskitoTimeMode = this.timeModeVariants[0];
}
`;export{t as default};
