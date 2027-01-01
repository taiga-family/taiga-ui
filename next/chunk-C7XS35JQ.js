import"./chunk-LQ6M4NCU.js";var o=`<tui-doc-page
    header="InputDateTime"
    package="KIT"
    type="components"
>
    <ng-template pageTab>
        <code>InputDateTime</code>
        =
        <code>Textfield</code>
        +
        <code>Calendar</code>
        + \u2764\uFE0F

        @for (example of examples; track example) {
            <tui-doc-example
                [component]="$index + 1 | tuiComponent"
                [content]="$index + 1 | tuiExample"
                [description]="description"
                [heading]="example"
            />

            <ng-template #description>
                @switch ($index) {
                    @case (1) {
                        Feel free to configure
                        <code>Calendar</code>
                        specific properties: disable adjacent months days, adds circled colored markers to some days,
                        control initial opened month and etc. Explore
                        <a
                            target="_blank"
                            tuiLink
                            [routerLink]="routes.Calendar"
                        >
                            <strong>Calendar</strong>
                        </a>
                        documentation page for more customization options.

                        <div
                            tuiNotification
                            class="notice"
                        >
                            <strong>
                                Don't set
                                <code>[min]</code>
                                /
                                <code>[max]</code>
                                and
                                <code>[disabledItemHandler]</code>
                                properties for
                                <code>&lt;tui-calendar\xA0/&gt;</code>
                                !
                            </strong>

                            <div>
                                <code>Calendar</code>
                                automatically inherits these properties from
                                <code>&lt;input tuiInputDateTime\xA0/&gt;</code>
                                and
                                <code>&lt;tui-textfield\xA0/&gt;</code>
                                .
                            </div>
                        </div>
                    }
                    @case (2) {
                        You can customize dropdown content and even extend its template
                    }
                    @case (3) {
                        If a field is optional, but unfinished field should be marked as invalid, use
                        <code>tuiUnfinishedValidator</code>
                        directive
                    }
                    @case (4) {
                        By default component works with our internal types called
                        <code>TuiDay</code>
                        and
                        <code>TuiTime</code>
                        . If you prefer to use anything else, like a string or native
                        <code>Date</code>
                        you can provide custom transformer in options to store value in different format in form control
                    }
                    @case (5) {
                        Formatting relies on
                        <code>TUI_DATE_FORMAT</code>
                        which you can override using
                        <code>tuiDateFormatProvider</code>
                        helper
                    }
                    @case (6) {
                        Use
                        <code>[tuiTimeFormat]</code>
                        directive (or
                        <code>tuiTimeFormatProvider</code>
                        ) to customize time part: pass
                        <code>dayPeriod</code>
                        with a tuple of two locale-specific markers to switch to a 12-hour format and
                        <code>separators</code>
                        to replace the characters between time segments.
                    }
                    @case (7) {
                        @if (!isMobile) {
                            <div tuiNotification>
                                Open this on a mobile device or enable emulation in DevTools and refresh the page to
                                explore this example!
                            </div>
                        }
                        <p>
                            You can use several different approaches to optimize UX on mobile devices when tapping the
                            icon.
                        </p>
                    }
                    @case (8) {
                        Individual disabled dates still can be typed in manually or picked on mobile in native picker
                        but control will be automatically marked as invalid
                    }
                    @case (9) {
                        Native mobile pickers have limited browser support for native datalist
                    }
                    @case (10) {
                        Type a date with keyboard or use pointer device with pickers inside a dropdown
                    }
                }
            </ng-template>
        }
    </ng-template>

    <ng-template pageTab>
        <tui-doc-demo [control]="control">
            <ng-template>
                <tui-textfield
                    [iconStart]="icons.iconStart"
                    [invalid]="controlDoc.invalid"
                    [tuiAppearanceFocus]="appearance.focus"
                    [tuiAppearanceState]="appearance.state"
                    [tuiDropdownAlign]="dropdown.align"
                    [tuiDropdownDirection]="dropdown.direction"
                    [tuiDropdownMinHeight]="dropdown.minHeight"
                    [tuiTextfieldCleaner]="textfieldDoc.cleaner"
                    [tuiTextfieldSize]="textfieldDoc.size"
                    [(open)]="dropdown.open"
                >
                    @if (textfieldDoc.size !== 's') {
                        <label tuiLabel>Choose date</label>
                    }

                    <input
                        tuiInputDateTime
                        [formControl]="control"
                        [max]="max"
                        [min]="min"
                        [placeholder]="textfieldDoc.size === 's' ? 'Choose date' : ''"
                        [readonly]="controlDoc.readonly"
                        [timeMode]="timeMode"
                        [tuiDisabled]="controlDoc.disabled"
                        [tuiTimeFormat]="{dayPeriod: timeFormatDoc.dayPeriod(), separators: timeFormatDoc.separators()}"
                    />

                    <tui-calendar *tuiDropdown />
                </tui-textfield>
            </ng-template>
        </tui-doc-demo>
        <table tuiDocAPI>
            <tr
                name="[timeMode]"
                tuiDocAPIItem
                type="MaskitoTimeMode"
                [items]="timeModeVariants"
                [(value)]="timeMode"
            >
                time format mode for SS and MS support
            </tr>

            <tr
                name="[min]"
                tuiDocAPIItem
                type="TuiDay | [TuiDay, TuiTime] | null"
                [items]="dates"
                [(value)]="min"
            >
                min date
            </tr>
            <tr
                name="[max]"
                tuiDocAPIItem
                type="TuiDay | [TuiDay, TuiTime] | null"
                [items]="dates"
                [(value)]="max"
            >
                max date
            </tr>
            <tbody
                #timeFormatDoc
                tuiDocTimeFormat
            ></tbody>
            <tbody
                #textfieldDoc
                tuiDocTextfield
            ></tbody>
            <tbody
                #appearance
                tuiDocAppearance
                [hiddenOptions]="['appearance', 'mode']"
            ></tbody>
            <tbody
                #icons
                tuiDocIcons
                [hiddenOptions]="['iconEnd']"
            ></tbody>
            <tbody
                #dropdown
                tuiDocDropdown
                [hiddenOptions]="[
                    'tuiDropdownEnabled',
                    'limitWidth',
                    'appearance',
                    'maxHeight',
                    'offset',
                    'dropdownSided',
                    'dropdownSidedOffset',
                ]"
            ></tbody>
            <tbody
                #controlDoc
                tuiDocControl
            ></tbody>
        </table>
    </ng-template>
</tui-doc-page>
`;export{o as default};
