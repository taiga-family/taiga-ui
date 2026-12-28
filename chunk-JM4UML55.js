import"./chunk-LQ6M4NCU.js";var t=`@if (control.value; as file) {
    @let error = (file | tuiFileRejected: {accept} | async)?.content;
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
            (click)="control.reset()"
        >
            Remove
        </button>
    </div>
} @else {
    <label tuiInputFiles>
        <input
            capture="user"
            tuiInputFiles
            [accept]="accept"
            [formControl]="control"
        />
    </label>
}
`;export{t as default};
