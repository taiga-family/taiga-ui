import"./chunk-LQ6M4NCU.js";var l=`<tui-textfield tuiTextfieldSize="m">
    <label tuiLabel>Limit</label>
    <textarea
        placeholder="Placeholder"
        tuiTextarea
        [formControl]="control"
        [limit]="100"
        [max]="5"
        [min]="3"
    ></textarea>
</tui-textfield>
<p>
    <button
        tuiButton
        type="button"
        (click)="control.setValue('Short text')"
    >
        Programmatically update
    </button>
</p>
`;export{l as default};
