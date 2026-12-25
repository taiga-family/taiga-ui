import"./chunk-LQ6M4NCU.js";var t=`import {AsyncPipe} from '@angular/common';
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '@demo/emulate/change-detection';
import {TuiAppearance, TuiButtonX, TuiIcon, TuiTitle} from '@taiga-ui/core';
import {TuiFile, TuiFilePipe} from '@taiga-ui/experimental';
import {
    TuiFade,
    TuiFileRejectedPipe,
    tuiFormatSize,
    TuiInputFiles,
    TuiInputFilesDirective,
} from '@taiga-ui/kit';

@Component({
    imports: [
        AsyncPipe,
        ReactiveFormsModule,
        TuiAppearance,
        TuiButtonX,
        TuiFade,
        TuiFile,
        TuiFilePipe,
        TuiFileRejectedPipe,
        TuiIcon,
        TuiInputFiles,
        TuiInputFilesDirective,
        TuiTitle,
    ],
    templateUrl: './index.html',
    styleUrl: './index.css',
    changeDetection,
})
export default class Example {
    protected readonly accept = 'image/*';
    protected readonly control = new FormControl<File | null>(null);
    protected readonly formatSize = tuiFormatSize;
}
`;export{t as default};
