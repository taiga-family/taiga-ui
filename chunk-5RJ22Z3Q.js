import"./chunk-LQ6M4NCU.js";var t=`<label tuiInputFiles>
    <input
        multiple
        tuiInputFiles
        [(ngModel)]="files"
    />
</label>

@if (files().length) {
    <div class="files">
        @for (file of files(); track file) {
            @let error = (file | tuiFileRejected | async)?.content;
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
                            {{ formatSize(['B', 'KB', 'MB'], file.size) }}
                        }
                    </div>
                </div>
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
`;export{t as default};
