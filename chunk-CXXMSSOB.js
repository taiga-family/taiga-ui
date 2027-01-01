import"./chunk-LQ6M4NCU.js";var l=`<label tuiInputFiles>
    <input
        tuiInputFiles
        [formControl]="control"
    />
    <ng-template let-dragged>
        <tui-icon icon="@tui.cloud-upload" />
        {{ dragged ? 'Drop the file here' : 'Choose a file or drag it here' }}
    </ng-template>
</label>
@if (control.value; as file) {
    @if ((file | tuiFileRejected | async)?.content; as error) {
        <p tuiAppearance="action-destructive">{{ error }}</p>
    } @else {
        <p class="name">Selected file: {{ file.name }}</p>
    }
}
`;export{l as default};
