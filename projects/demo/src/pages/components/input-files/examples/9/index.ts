import {Component, signal} from '@angular/core';
import {FormControl, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '@demo/emulate/change-detection';
import {encapsulation} from '@demo/emulate/encapsulation';
import {
    TuiButton,
    TuiButtonX,
    TuiIcon,
    TuiLink,
    TuiLoader,
    type TuiSizeL,
    type TuiSizeS,
    TuiTitle,
} from '@taiga-ui/core';
import {TuiFile} from '@taiga-ui/experimental';
import {
    TuiFade,
    type TuiFileLike,
    TuiFiles,
    TuiProgressCircle,
    TuiSegmented,
} from '@taiga-ui/kit';

type Size = TuiSizeL | TuiSizeS;

type State = 'error' | 'file' | 'image' | 'loading' | 'progress' | 'retry';

interface Item {
    readonly name: string;
    readonly state: State;
    readonly text: string;
}

@Component({
    imports: [
        FormsModule,
        ReactiveFormsModule,
        TuiButton,
        TuiButtonX,
        TuiFade,
        TuiFile,
        TuiFiles,
        TuiIcon,
        TuiLink,
        TuiLoader,
        TuiProgressCircle,
        TuiSegmented,
        TuiTitle,
    ],
    templateUrl: './index.html',
    styleUrl: './index.css',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly sizes = ['s', 'm', 'l'] as const;
    protected readonly listSize = signal<Size>('l');
    protected readonly cardsZoneSize = signal<Size>('l');
    protected readonly control = new FormControl<readonly TuiFileLike[]>([], {
        nonNullable: true,
    });

    protected readonly items: readonly Item[] = [
        {name: 'filename.doc', state: 'file', text: '30 MB'},
        {
            name: 'filename_very_long_long_long_long_long_name.doc',
            state: 'file',
            text: '5 MB',
        },
        {name: 'filename.jpg', state: 'image', text: '512 KB'},
        {name: 'filename.doc', state: 'progress', text: '3 MB / 5 MB'},
        {name: 'filename.doc', state: 'loading', text: 'Uploading...'},
        {name: 'filename.doc', state: 'error', text: 'Over 30 MB'},
        {name: 'filename.doc', state: 'retry', text: 'Not uploaded'},
    ];
}
