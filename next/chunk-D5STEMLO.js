import"./chunk-LQ6M4NCU.js";var o=`import {AsyncPipe} from '@angular/common';
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '@demo/emulate/change-detection';
import {TuiAppearance, TuiIcon} from '@taiga-ui/core';
import {TuiFileRejectedPipe, TuiInputFiles, TuiInputFilesDirective} from '@taiga-ui/kit';

@Component({
    imports: [
        AsyncPipe,
        ReactiveFormsModule,
        TuiAppearance,
        TuiFileRejectedPipe,
        TuiIcon,
        TuiInputFiles,
        TuiInputFilesDirective,
    ],
    templateUrl: './index.html',
    styleUrl: './index.css',
    changeDetection,
})
export default class Example {
    protected readonly control = new FormControl<File | null>(null);
}
`;export{o as default};
