import"./chunk-LQ6M4NCU.js";var i=`import {AsyncPipe, NgTemplateOutlet} from '@angular/common';
import {Component, signal} from '@angular/core';
import {FormControl, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {changeDetection} from '@demo/emulate/change-detection';
import {TuiAppearance, TuiButtonX, TuiError, TuiIcon, TuiTitle} from '@taiga-ui/core';
import {TuiFile, TuiFilePipe} from '@taiga-ui/experimental';
import {
    TuiFade,
    TuiFileRejectedPipe,
    tuiFormatSize,
    TuiInputFiles,
    TuiInputFilesDirective,
    TuiLineClamp,
    TuiSegmented,
} from '@taiga-ui/kit';
import {TuiItemGroup} from '@taiga-ui/layout';

@Component({
    imports: [
        AsyncPipe,
        FormsModule,
        NgTemplateOutlet,
        ReactiveFormsModule,
        TuiAppearance,
        TuiButtonX,
        TuiError,
        TuiFade,
        TuiFile,
        TuiFilePipe,
        TuiFileRejectedPipe,
        TuiIcon,
        TuiInputFiles,
        TuiInputFilesDirective,
        TuiItemGroup,
        TuiLineClamp,
        TuiSegmented,
        TuiTitle,
    ],
    templateUrl: './index.html',
    styleUrl: './index.css',
    changeDetection,
})
export default class Example {
    protected readonly sizes = ['s', 'm', 'l'] as const;
    protected readonly layouts = ['List', 'Cards'] as const;
    protected readonly size = signal<(typeof this.sizes)[number]>('m');
    protected readonly layout = signal<(typeof this.layouts)[number]>('List');
    protected readonly accept = '.jpg, .jpeg, .png, .pdf, .txt';
    protected readonly maxFiles = 5;
    protected readonly control = new FormControl<File[]>([], {
        nonNullable: true,
        validators: [Validators.maxLength(this.maxFiles)],
    });

    protected readonly formatSize = tuiFormatSize;

    protected remove(file: File): void {
        this.control.setValue(this.control.value.filter((current) => current !== file));
    }
}
`;export{i as default};
