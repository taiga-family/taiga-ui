import"./chunk-LQ6M4NCU.js";var i=`import {AsyncPipe} from '@angular/common';
import {Component, inject, LOCALE_ID} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {TuiDocControl} from '@demo/components/control';
import {changeDetection} from '@demo/emulate/change-detection';
import {TuiDemo} from '@demo/utils';
import {
    TuiAppearance,
    TuiButtonX,
    TuiIcon,
    type TuiSizeL,
    type TuiSizeS,
    TuiTitle,
} from '@taiga-ui/core';
import {TuiFile, TuiFilePipe} from '@taiga-ui/experimental';
import {
    TUI_DIGITAL_INFORMATION_UNITS,
    TUI_FILE_OPTIONS,
    TUI_FILE_TEXTS,
    TuiFade,
    TuiFileRejectedPipe,
    TuiInputFiles,
    TuiInputFilesDirective,
} from '@taiga-ui/kit';

@Component({
    imports: [
        AsyncPipe,
        ReactiveFormsModule,
        TuiAppearance,
        TuiButtonX,
        TuiDemo,
        TuiDocControl,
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
export default class PageComponent {
    protected readonly examples = [
        'Single',
        'Multiple',
        'Custom content',
        'Camera capture',
        'Template-driven forms',
    ];

    protected readonly locale = inject(LOCALE_ID);
    protected readonly units = inject(TUI_DIGITAL_INFORMATION_UNITS);
    protected readonly fileTexts = inject(TUI_FILE_TEXTS);
    protected readonly formatSize = inject(TUI_FILE_OPTIONS).formatSize;
    protected readonly control = new FormControl<File | File[] | null>(null);
    protected readonly acceptVariants = [
        'image/*',
        'application/pdf',
        'image/*,application/pdf',
    ];

    protected readonly maxFileSizeVariants = [
        100,
        512000,
        30 * 1000 * 1000,
        2.2 * 1000 * 1000,
    ];

    protected readonly zoneSizeVariants: ReadonlyArray<TuiSizeL | TuiSizeS> = [
        's',
        'm',
        'l',
    ];

    protected multiple = true;
    protected accept = '';
    protected maxFileSize = this.maxFileSizeVariants[2]!;
    protected zoneSize = this.zoneSizeVariants[1]!;

    protected get files(): readonly File[] {
        const {value} = this.control;

        if (!value) {
            return [];
        }

        return Array.isArray(value) ? value : [value];
    }

    protected removeFile(file: File): void {
        const {value} = this.control;

        this.control.setValue(
            Array.isArray(value) ? value.filter((current) => current !== file) : null,
        );
    }

    protected multipleChange(multiple: boolean): void {
        this.control.reset();
        this.multiple = multiple;
    }
}
`;export{i as default};
