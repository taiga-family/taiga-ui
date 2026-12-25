# InputFiles

- **Package**: `KIT`
- **Type**: components

An input for uploading one or several files using native input file capabilities

### Example

```html
<label [tuiInputFiles]="zoneSize">
<input tuiInputFiles [accept]="accept" [formControl]="control" [invalid]="controlDoc.invalid" [maxFileSize]="maxFileSize" [multiple]="multiple" [tuiDisabled]="controlDoc.disabled" (reject)="reject.emitEvent($event)" />
</label> @for (file of files; track file) { @let error = (file | tuiFileRejected: {accept, maxFileSize} | async)?.content; @let image = file.type.startsWith('image/'); <div orientation="horizontal" tuiFile > @if (image) { <img alt="" [src]="file | tuiFile" /> } @if (!image || error) { <tui-icon [icon]="error ? '@tui.circle-x' : '@tui.file'" [tuiAppearance]="error ? 'action-destructive' : ''" /> } <div tuiFade tuiTitle >
<div class="name">{{ file.name }}</div>
<div tuiSubtitle> @if (error) { <span tuiAppearance="action-destructive">{{ error }}</span> } @else { {{ formatSize(units(), file.size, locale) }} } </div>
</div>
<button tuiButtonX type="button" (click)="removeFile(file)" > {{ fileTexts().remove }} </button>
</div> }
```

### API - Inputs

| Property | Type | Description |
|----------|-----|----------|
| [accept] | `string` | allowed formats |
| [maxFileSize] | `number` | max file size in bytes (30 MB by default — 30 * 1000 * 1000) |
| [multiple] | `boolean` | allows to upload several files |
| [tuiInputFiles] | `TuiSizeL \| TuiSizeS` | drop zone size |

### API - Outputs

| Event | Type | Description |
|-------|------|-------------|
| (reject) | `TuiFileLike[]` | emits files that were rejected. |

### Usage Examples

#### Single

Selecting one file at a time

**Template:**
```html
@if (control.value; as file) { @let error = (file | tuiFileRejected | async)?.content; @let image = file.type.startsWith('image/'); <div orientation="horizontal" tuiFile > @if (image) { <img alt="" [src]="file | tuiFile" /> } @if (!image || error) { <tui-icon [icon]="error ? '@tui.circle-x' : '@tui.file'" [tuiAppearance]="error ? 'action-destructive' : ''" /> } <div tuiFade tuiTitle >
<div class="name">{{ file.name }}</div>
<div tuiSubtitle> @if (error) { <span tuiAppearance="action-destructive">{{ error }}</span> } @else { {{ formatSize(['B', 'KB', 'MB'], file.size) }} } </div>
</div>
<button tuiButtonX type="button" (click)="control.reset()" > Remove </button>
</div> } @else { <label tuiInputFiles>
<input tuiInputFiles [formControl]="control" />
</label> }
```

**TypeScript:**
```ts
import {AsyncPipe} from '@angular/common';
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
    protected readonly control = new FormControl<File | null>(null);
    protected readonly formatSize = tuiFormatSize;
}
```

**CSS:**
```css
.name {
    white-space: nowrap;
}
```

#### Multiple

Selecting up to five images or documents and displaying them as a list or cards

**Template:**
```html
<div tuiItemGroup class="controls" >
<div>
<div id="files-size">Size</div>
<tui-segmented aria-labelledby="files-size" role="group" class="sizes" > @for (option of sizes; track option) { <label> {{ option }} <input name="zone-size" type="radio" [value]="option" [(ngModel)]="size" />
</label> } </tui-segmented>
</div>
<div>
<div id="files-layout">Layout</div>
<tui-segmented aria-labelledby="files-layout" role="group" > @for (option of layouts; track option) { <label> {{ option }} <input name="files-layout" type="radio" [value]="option" [(ngModel)]="layout" />
</label> } </tui-segmented>
</div>
</div>
<label [tuiInputFiles]="size()">
<input multiple tuiInputFiles [accept]="accept" [formControl]="control" />
<ng-template let-dragged>
<span class="drop-content">
<tui-icon aria-hidden="true" icon="@tui.cloud-upload" tuiAppearance="action" class="upload-icon" />
<span class="main-text"> @if (dragged) { Drop files here } @else { <span tuiAppearance="action">Choose files</span> or drag them here } </span>
<span class="formats">JPG, JPEG, PNG, PDF, TXT</span>
</span>
</ng-template>
</label> @if (control.value.length) { <div class="files" [class.cards]="layout() === 'Cards'" > @for (file of control.value; track file) { @let error = (file | tuiFileRejected: {accept} | async)?.content; @let image = file.type.startsWith('image/'); <div tuiFile [orientation]="layout() === 'List' ? 'horizontal' : 'vertical'" [size]="layout() === 'List' ? size() : 'l'" > @if (image) { <img alt="" [src]="file | tuiFile" /> } @if (!image || error) { <tui-icon [icon]="error ? '@tui.circle-x' : '@tui.file'" [tuiAppearance]="error ? 'action-destructive' : ''" /> } @if (layout() === 'List') { <div tuiFade tuiTitle >
<div class="name">{{ file.name }}</div>
<ng-container *ngTemplateOutlet="subtitle" />
</div> } @else { <div tuiTitle>
<tui-line-clamp [content]="file.name" [lineHeight]="20" [linesLimit]="2" />
<ng-container *ngTemplateOutlet="subtitle" />
</div> } <ng-template #subtitle>
<div tuiSubtitle> @if (error) { <span tuiAppearance="action-destructive">{{ error }}</span> } @else { {{ formatSize(['B', 'KB', 'MB'], file.size) }} } </div>
</ng-template>
<button tuiButtonX type="button" (click)="remove(file)" > Remove </button>
</div> } </div> } <tui-error [error]="control.hasError('maxlength') ? `Select up to ${maxFiles} files` : null" />
```

**TypeScript:**
```ts
import {AsyncPipe, NgTemplateOutlet} from '@angular/common';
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
```

**CSS:**
```css
:host {
    display: block;
    inline-size: 20rem;
    max-inline-size: 100%;
}

.controls {
    margin-block-end: 0.5rem;
}

.sizes {
    text-transform: uppercase;
}

.drop-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: inherit;
}

.upload-icon {
    --tui-icon-size: 1.75rem;

    font-size: 1.75rem;
}

[data-size='s'] .upload-icon {
    --tui-icon-size: 1.5rem;

    font-size: 1.5rem;
}

.main-text {
    font: var(--tui-typography-ui-s);
}

[data-size='l'] .main-text {
    font: var(--tui-typography-ui-m);
}

.formats {
    color: var(--tui-text-secondary);
    font: var(--tui-typography-ui-2xs);
}

.files {
    margin-block-start: 0.5rem;
}

.cards {
    display: flex;
    flex-wrap: wrap;
    align-items: start;
    gap: 1rem;
    margin-block-start: 1rem;
}

.name {
    white-space: nowrap;
}
```

#### Custom content

Customizing drop area

**Template:**
```html
<label tuiInputFiles>
<input tuiInputFiles [formControl]="control" />
<ng-template let-dragged>
<tui-icon icon="@tui.cloud-upload" /> {{ dragged ? 'Drop the file here' : 'Choose a file or drag it here' }} </ng-template>
</label> @if (control.value; as file) { @if ((file | tuiFileRejected | async)?.content; as error) { <p tuiAppearance="action-destructive">{{ error }}</p> } @else { <p class="name">Selected file: {{ file.name }}</p> } }
```

**TypeScript:**
```ts
import {AsyncPipe} from '@angular/common';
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
```

**CSS:**
```css
.name {
    overflow-wrap: anywhere;
}
```

#### Camera capture

The capture attribute works only on mobile browsers

**Template:**
```html
@if (control.value; as file) { @let error = (file | tuiFileRejected: {accept} | async)?.content; @let image = file.type.startsWith('image/'); <div orientation="horizontal" tuiFile > @if (image) { <img alt="" [src]="file | tuiFile" /> } @if (!image || error) { <tui-icon [icon]="error ? '@tui.circle-x' : '@tui.file'" [tuiAppearance]="error ? 'action-destructive' : ''" /> } <div tuiFade tuiTitle >
<div class="name">{{ file.name }}</div>
<div tuiSubtitle> @if (error) { <span tuiAppearance="action-destructive">{{ error }}</span> } @else { {{ formatSize(['B', 'KB', 'MB'], file.size) }} } </div>
</div>
<button tuiButtonX type="button" (click)="control.reset()" > Remove </button>
</div> } @else { <label tuiInputFiles>
<input capture="user" tuiInputFiles [accept]="accept" [formControl]="control" />
</label> }
```

**TypeScript:**
```ts
import {AsyncPipe} from '@angular/common';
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
```

**CSS:**
```css
.name {
    white-space: nowrap;
}
```

#### Template-driven forms

Binding selected files with `ngModel`

**Template:**
```html
<label tuiInputFiles>
<input multiple tuiInputFiles [(ngModel)]="files" />
</label> @if (files().length) { <div class="files"> @for (file of files(); track file) { @let error = (file | tuiFileRejected | async)?.content; @let image = file.type.startsWith('image/'); <div orientation="horizontal" tuiFile > @if (image) { <img alt="" [src]="file | tuiFile" /> } @if (!image || error) { <tui-icon [icon]="error ? '@tui.circle-x' : '@tui.file'" [tuiAppearance]="error ? 'action-destructive' : ''" /> } <div tuiFade tuiTitle >
<div class="name">{{ file.name }}</div>
<div tuiSubtitle> @if (error) { <span tuiAppearance="action-destructive">{{ error }}</span> } @else { {{ formatSize(['B', 'KB', 'MB'], file.size) }} } </div>
</div>
<button tuiButtonX type="button" (click)="remove(file)" > Remove </button>
</div> } </div> }
```

**TypeScript:**
```ts
import {AsyncPipe} from '@angular/common';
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
```

**CSS:**
```css
.files {
    margin-block-start: 0.5rem;
}

.name {
    white-space: nowrap;
}
```
