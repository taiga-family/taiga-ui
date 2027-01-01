import"./chunk-LQ6M4NCU.js";var i=`<button
    tuiButton
    tuiDropdown
    tuiDropdownAuto
    type="button"
>
    Show picker
    <tui-emoji-picker
        *tuiDropdown="let close"
        waIntersectionRootMargin="-101px 0px 0px 0px"
        (emoji)="alerts.open($event.unicode).subscribe(); close()"
    >
        <header #header>
            <tui-tabs
                size="m"
                [activeItemIndex]="index()"
            >
                @for (icon of icons; track $index) {
                    <button
                        tuiTab
                        (click.stop)="scrollTo($index, header)"
                    >
                        <tui-icon [icon]="icon" />
                        {{ groups()?.[$index < 2 ? $index : $index + 1] }}
                    </button>
                }
            </tui-tabs>
            <tui-textfield
                iconStart="@tui.search"
                tuiTextfieldSize="m"
            >
                <input
                    placeholder="Search emoji"
                    tuiInput
                    [(ngModel)]="value"
                />
            </tui-textfield>
        </header>
    </tui-emoji-picker>
</button>
`;export{i as default};
