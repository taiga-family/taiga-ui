import"./chunk-LQ6M4NCU.js";var i=`<tui-doc-page
    header="InputFiles"
    package="KIT"
    path="kit/components/files"
    type="components"
>
    <ng-template pageTab>
        <div>An input for uploading one or several files using native input file capabilities</div>

        @for (example of examples; track example) {
            <tui-doc-example
                [component]="$index + 1 | tuiComponent"
                [content]="$index + 1 | tuiExample"
                [description]="description"
                [heading]="example"
            >
                <ng-template #description>
                    @switch ($index) {
                        @case (0) {
                            Selecting one file at a time
                        }
                        @case (1) {
                            Selecting up to five images or documents and displaying them as a list or cards
                        }
                        @case (2) {
                            Customizing drop area
                        }
                        @case (3) {
                            The capture attribute works only on mobile browsers
                        }
                        @case (4) {
                            Binding selected files with
                            <code>ngModel</code>
                        }
                    }
                </ng-template>
            </tui-doc-example>
        }
    </ng-template>

    <ng-template pageTab>
        <tui-doc-demo>
            <label [tuiInputFiles]="zoneSize">
                <input
                    tuiInputFiles
                    [accept]="accept"
                    [formControl]="control"
                    [invalid]="controlDoc.invalid"
                    [maxFileSize]="maxFileSize"
                    [multiple]="multiple"
                    [tuiDisabled]="controlDoc.disabled"
                    (reject)="reject.emitEvent($event)"
                />
            </label>
            @for (file of files; track file) {
                @let error = (file | tuiFileRejected: {accept, maxFileSize} | async)?.content;
                @let image = file.type.startsWith('image/');

                <div
                    orientation="horizontal"
                    tuiFile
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
                    <div
                        tuiFade
                        tuiTitle
                    >
                        <div class="name">{{ file.name }}</div>
                        <div tuiSubtitle>
                            @if (error) {
                                <span tuiAppearance="action-destructive">{{ error }}</span>
                            } @else {
                                {{ formatSize(units(), file.size, locale) }}
                            }
                        </div>
                    </div>
                    <button
                        tuiButtonX
                        type="button"
                        (click)="removeFile(file)"
                    >
                        {{ fileTexts().remove }}
                    </button>
                </div>
            }
        </tui-doc-demo>
        <h3>TuiInputFiles</h3>
        <table tuiDocAPI>
            <tr
                name="[accept]"
                tuiDocAPIItem
                type="string"
                [items]="acceptVariants"
                [(value)]="accept"
            >
                allowed formats
            </tr>
            <tr
                name="[maxFileSize]"
                tuiDocAPIItem
                type="number"
                [items]="maxFileSizeVariants"
                [(value)]="maxFileSize"
            >
                max file size in bytes (30 MB by default \u2014 30 * 1000 * 1000)
            </tr>
            <tr
                name="[multiple]"
                tuiDocAPIItem
                type="boolean"
                [(value)]="multiple"
                (valueChange)="multipleChange($event ?? false)"
            >
                allows to upload several files
            </tr>
            <tr
                name="[tuiInputFiles]"
                tuiDocAPIItem
                type="TuiSizeL | TuiSizeS"
                [items]="zoneSizeVariants"
                [(value)]="zoneSize"
            >
                drop zone size
            </tr>
            <tr
                #reject
                name="(reject)"
                tuiDocAPIItem
                type="TuiFileLike[]"
            >
                emits files that were rejected.
            </tr>
            <tbody
                #controlDoc
                tuiDocControl
                [hiddenOptions]="['readonly']"
            ></tbody>
        </table>
    </ng-template>
</tui-doc-page>
`;export{i as default};
