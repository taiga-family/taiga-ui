import"./chunk-LQ6M4NCU.js";var o=`<tui-doc-page
    header="TimePicker"
    package="EXPERIMENTAL"
    type="components"
>
    <ng-template pageTab>
        <tui-doc-example
            heading="Basic"
            [component]="1 | tuiComponent"
            [content]="1 | tuiExample"
        />
    </ng-template>
    <ng-template pageTab>
        <tui-doc-demo>
            <tui-time-picker
                [mode]="mode"
                [tuiTimeFormat]="{dayPeriod: timeFormatDoc.dayPeriod(), separators: timeFormatDoc.separators()}"
            />
        </tui-doc-demo>
        <table tuiDocAPI>
            <tr
                name="[mode]"
                tuiDocAPIItem
                type="MaskitoTimeMode"
                [items]="modeVariants"
                [(value)]="mode"
            >
                Determines which time segments are shown. Use
                <code>TUI_TIME_FORMAT</code>
                to enable 12-hour time and show an AM/PM wheel. Defaults to
                <code>TUI_INPUT_TIME_OPTIONS.mode</code>
                (
                <code>HH:MM</code>
                unless configured).
            </tr>
            <tr
                name="[(value)]"
                tuiDocAPIItem
                type="TuiTime"
            >
                The selected time. Defaults to midnight. Changing a wheel updates its time segment and preserves the
                other segments.
            </tr>
            <tbody
                #timeFormatDoc
                tuiDocTimeFormat
            ></tbody>
        </table>
    </ng-template>
</tui-doc-page>
`;export{o as default};
