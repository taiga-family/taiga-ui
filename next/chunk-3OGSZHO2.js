import"./chunk-LQ6M4NCU.js";var o=`<tui-doc-page
    header="InputMonth"
    package="KIT"
    type="components"
>
    <ng-template pageTab>
        <code>InputMonth</code>
        =
        <code>Textfield</code>
        +
        <code>CalendarMonth</code>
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
                        Form control value is
                        <a
                            href="https://github.com/search?q=%2Fexport+class+TuiMonth%28%3C%7C%5Cs%29%2F+language%3ATypeScript+repo%3Ataiga-family%2Ftaiga-ui+&type=code"
                            rel="noreferrer"
                            target="_blank"
                            tuiLink
                        >
                            TuiMonth
                        </a>
                        or
                        <code>null</code>
                        when empty
                    }
                    @case (2) {
                        Use all powers of
                        <code>Textfield</code>
                        : put any number of
                        <a
                            target="_blank"
                            tuiLink
                            [routerLink]="routes.Icon"
                        >
                            <strong>Icons</strong>
                        </a>
                        and
                        <a
                            target="_blank"
                            tuiLink
                            [routerLink]="routes.Tooltip"
                        >
                            <strong>Tooltips</strong>
                        </a>
                        inside (and control their order and color), modify the size of the textbox and etc. Explore
                        <a
                            target="_blank"
                            tuiLink
                            [routerLink]="routes.Input"
                        >
                            <strong>Input</strong>
                        </a>
                        documentation page for more customization options.
                    }
                    @case (4) {
                        Use
                        <code>[content]</code>
                        of
                        <code>Textfield</code>
                        to customize view of selected value
                        <strong>inside textfield</strong>
                        .

                        <p>
                            To switch language inside calendar \u2013 read documentation page
                            <a
                                tuiLink
                                [routerLink]="routes.I18N"
                            >
                                "Internationalization"
                            </a>
                            .
                        </p>
                    }
                    @case (5) {
                        <div>
                            Add
                            <code>type="month"</code>
                            for
                            <code>&lt;input\xA0/&gt;</code>
                            to enable built-in browser picker for mobile devices.
                        </div>
                        <div
                            appearance="warning"
                            tuiNotification
                            [style.margin-block-start.rem]="1"
                        >
                            <strong>Browser support limitations!</strong>

                            <div>
                                Native picker does not have
                                <code>[disabledItemHandler]</code>
                                feature.
                            </div>
                            <div>
                                Also, we discourage to use
                                <code>[min]</code>
                                /
                                <code>[max]</code>
                                properties with enabled native picker \u2013 it has rather limited browser support.
                            </div>
                        </div>
                    }
                    @case (6) {
                        Use
                        <code>tuiInputMonthRange</code>
                        to enable possibility to select range of months.

                        <p>
                            All features described above are applicable for it too. Moreover, it provides two additional
                            features:
                            <code>minLength</code>
                            /
                            <code>maxLength</code>
                            \u2013 minimal / maximal length of the selected range.
                        </p>
                        <div
                            tuiNotification
                            [style.margin-block-start.rem]="1"
                        >
                            Form control value is
                            <a
                                href="https://github.com/search?q=%2Fexport+class+TuiMonthRange%28%3C%7C%5Cs%29%2F+language%3ATypeScript+repo%3Ataiga-family%2Ftaiga-ui+&type=code"
                                rel="noreferrer"
                                target="_blank"
                                tuiLink
                            >
                                TuiMonthRange
                            </a>
                            or
                            <code>null</code>
                            (for uncompleted range or empty textfield) types.
                        </div>
                    }
                    @case (7) {
                        This example pairs
                        <code>InputMonth</code>
                        and
                        <code>InputMonthRange</code>
                        with the experimental calendar and shows how to set limits on selectable months and range
                        length.
                    }
                }
            </ng-template>
        }
    </ng-template>

    <ng-template pageTab>
        <tui-doc-demo [control]="control">
            <ng-template>
                <tui-textfield
                    [invalid]="controlDoc.invalid"
                    [tuiAppearanceFocus]="appearance.focus"
                    [tuiAppearanceState]="appearance.state"
                    [tuiTextfieldCleaner]="textfieldDoc.cleaner"
                    [tuiTextfieldSize]="textfieldDoc.size"
                >
                    <input
                        placeholder="Month"
                        tuiInputMonth
                        [formControl]="control"
                        [readonly]="controlDoc.readonly"
                        [tuiDisabled]="controlDoc.disabled"
                    />

                    <tui-calendar-month
                        *tuiDropdown
                        [disabledItemHandler]="disabledItemHandler"
                        [max]="max"
                        [min]="min"
                        [(year)]="year"
                    />
                </tui-textfield>
            </ng-template>
        </tui-doc-demo>
        <table tuiDocAPI>
            <tbody>
                <tr>
                    <td colspan="3">
                        <span tuiTitle>
                            <a
                                target="_blank"
                                tuiLink
                                [routerLink]="routes.CalendarMonth"
                            >
                                <strong>CalendarMonth</strong>
                            </a>
                        </span>
                    </td>
                </tr>

                <tr
                    name="[min]"
                    tuiDocAPIItem
                    type="TuiMonth | null"
                    [items]="monthVariants"
                    [(value)]="min"
                >
                    the lowest value in the range of permitted dates
                </tr>

                <tr
                    name="[max]"
                    tuiDocAPIItem
                    type="TuiMonth | null"
                    [items]="monthVariants"
                    [(value)]="max"
                >
                    the greatest value in the range of permitted dates
                </tr>

                <tr
                    name="[disabledItemHandler]"
                    tuiDocAPIItem
                    type="TuiBooleanHandler<TuiMonth>"
                    [items]="disabledItemHandlerVariants"
                    [(value)]="disabledItemHandler"
                >
                    a handler that gets a date and returns true if it is disabled.
                    <strong>Must be a pure function!</strong>
                </tr>

                <tr
                    name="[(year)]"
                    tuiDocAPIItem
                    type="TuiYear"
                    [items]="yearVariants"
                    [(value)]="year"
                >
                    current year
                </tr>
            </tbody>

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
                #controlDoc
                tuiDocControl
            ></tbody>
        </table>
    </ng-template>
</tui-doc-page>
`;export{o as default};
