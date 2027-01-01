import"./chunk-LQ6M4NCU.js";var t=`import {AsyncPipe} from '@angular/common';
import {Component, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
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
        FormsModule,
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
    protected readonly files = signal<readonly File[]>([]);
    protected readonly formatSize = tuiFormatSize;

    protected remove(file: File): void {
        this.files.update((files) => files.filter((current) => current !== file));
    }
}
`;export{t as default};
