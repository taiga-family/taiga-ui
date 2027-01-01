import"./chunk-LQ6M4NCU.js";var o=`<p>
    Right click this button ->
    <button
        appearance="secondary"
        iconStart="@tui.settings"
        size="m"
        tuiDropdown
        tuiDropdownContext
        tuiIconButton
        type="button"
        class="icon"
    >
        Settings
        <ng-container *tuiDropdown="let close">
            <span class="text">Nothing special</span>
            <button
                appearance="icon"
                iconStart="@tui.x"
                size="xs"
                tuiIconButton
                type="button"
                class="button"
                (click)="close()"
            >
                Close
            </button>
        </ng-container>
    </button>
</p>
`;export{o as default};
