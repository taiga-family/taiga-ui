import"./chunk-LQ6M4NCU.js";var t=`<div
    tuiItemGroup
    class="controls"
>
    <div>
        <div id="files-size">Size</div>
        <tui-segmented
            aria-labelledby="files-size"
            role="group"
            class="sizes"
        >
            @for (option of sizes; track option) {
                <label>
                    {{ option }}
                    <input
                        name="zone-size"
                        type="radio"
                        [value]="option"
                        [(ngModel)]="size"
                    />
                </label>
            }
        </tui-segmented>
    </div>
    <div>
        <div id="files-layout">Layout</div>
        <tui-segmented
            aria-labelledby="files-layout"
            role="group"
        >
            @for (option of layouts; track option) {
                <label>
                    {{ option }}
                    <input
                        name="files-layout"
                        type="radio"
                        [value]="option"
                        [(ngModel)]="layout"
                    />
                </label>
            }
        </tui-segmented>
    </div>
</div>

<label [tuiInputFiles]="size()">
    <input
        multiple
        tuiInputFiles
        [accept]="accept"
        [formControl]="control"
    />
    <ng-template let-dragged>
        <span class="drop-content">
            <tui-icon
                aria-hidden="true"
                icon="@tui.cloud-upload"
                tuiAppearance="action"
                class="upload-icon"
            />
            <span class="main-text">
                @if (dragged) {
                    Drop files here
                } @else {
                    <span tuiAppearance="action">Choose files</span>
                    or drag them here
                }
            </span>
            <span class="formats">JPG, JPEG, PNG, PDF, TXT</span>
        </span>
    </ng-template>
</label>

@if (control.value.length) {
    <div
        class="files"
        [class.cards]="layout() === 'Cards'"
    >
        @for (file of control.value; track file) {
            @let error = (file | tuiFileRejected: {accept} | async)?.content;
            @let image = file.type.startsWith('image/');

            <div
                tuiFile
                [orientation]="layout() === 'List' ? 'horizontal' : 'vertical'"
                [size]="layout() === 'List' ? size() : 'l'"
            >
                @if (image) {
                    <img
                        alt=""
                        [src]="file | tuiFile"
                    />
                }
                @if (!image || error) {
                    <tui-icon
                        [icon]="error ? '@tui.circle-x' : '@tui.file'"
                        [tuiAppearance]="error ? 'action-destructive' : ''"
                    />
                }
                @if (layout() === 'List') {
                    <div
                        tuiFade
                        tuiTitle
                    >
                        <div class="name">{{ file.name }}</div>
                        <ng-container *ngTemplateOutlet="subtitle" />
                    </div>
                } @else {
                    <div tuiTitle>
                        <tui-line-clamp
                            [content]="file.name"
                            [lineHeight]="20"
                            [linesLimit]="2"
                        />
                        <ng-container *ngTemplateOutlet="subtitle" />
                    </div>
                }
                <ng-template #subtitle>
                    <div tuiSubtitle>
                        @if (error) {
                            <span tuiAppearance="action-destructive">{{ error }}</span>
                        } @else {
                            {{ formatSize(['B', 'KB', 'MB'], file.size) }}
                        }
                    </div>
                </ng-template>
                <button
                    tuiButtonX
                    type="button"
                    (click)="remove(file)"
                >
                    Remove
                </button>
            </div>
        }
    </div>
}

<tui-error [error]="control.hasError('maxlength') ? \`Select up to \${maxFiles} files\` : null" />
`;export{t as default};
