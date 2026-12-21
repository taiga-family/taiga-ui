import"./chunk-LQ6M4NCU.js";var o=`<tui-doc-page
    header="InputTime"
    package="KIT"
    type="components"
>
    <ng-template pageTab>
        <code>InputTime</code>
        allows users to enter and edit time values using a keyboard, dropdown or even browser native picker.

        @for (example of examples; track example) {
            <tui-doc-example
                [component]="$index + 1 | tuiComponent"
                [content]="$index + 1 | tuiExample"
                [description]="description"
                [heading]="example"
            />

            <ng-template #description>
                @switch ($index) {
                    @case (0) {
                        <code>InputTime</code>
                        supports all possible time segments: hours, minutes, seconds, and even milliseconds. Property
                        <code>mode</code>
                        allows to choose specific combination of the segments. Explore
                        <a
                            href="https://github.com/taiga-family/maskito/blob/main/projects/kit/src/lib/types/time-mode.ts"
                            target="_blank"
                            tuiLink
                        >
                            <strong>MaskitoTimeMode</strong>
                        </a>
                        type to see all available modes.
                    }
                    @case (1) {
                        Use
                        <code>[tuiTimeFormat]="&#123;dayPeriod&#125;"</code>
                        directive with a tuple of two locale-specific markers (e.g.
                        <code>['AM', 'PM']</code>
                        , chinese
                        <code>['\u4E0A\u5348', '\u4E0B\u5348']</code>
                        , greek
                        <code>['\u03C0.\u03BC.', '\u03BC.\u03BC.']</code>
                        and etc.) to switch the mask to a 12-hour time format with a meridiem suffix.

                        <p class="note">
                            Use
                            <code>['', '']</code>
                            (default) to keep the 24-hour format. Also available through
                            <code>tuiTimeFormatProvider</code>
                            .
                        </p>
                    }
                    @case (2) {
                        Use
                        <code>[tuiTimeFormat]="&#123;separators&#125;"</code>
                        directive to customize separators between time segments (from left to right), e.g. French
                        Canadian
                        <code>[' h ', ' min ', ',']</code>
                        . Missing positions fall back to the canonical separators of the
                        <code>mode</code>
                        .

                        <p class="note">
                            Also available through
                            <code>tuiTimeFormatProvider</code>
                            .
                        </p>
                    }
                    @case (3) {
                        <div>
                            Form control value is
                            <a
                                href="https://github.com/search?q=%2Fexport+class+TuiTime%28%3C%7C%5Cs%29%2F+language%3ATypeScript+repo%3Ataiga-family%2Ftaiga-ui+&type=code"
                                rel="noreferrer"
                                target="_blank"
                                tuiLink
                            >
                                TuiTime
                            </a>
                            or
                            <code>null</code>
                            when empty
                        </div>

                        <p>
                            If a field is optional, but unfinished field should be marked as invalid, use
                            <code>tuiUnfinishedValidator</code>
                            directive
                        </p>
                    }
                    @case (5) {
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
                    @case (6) {
                        Property
                        <code>accept</code>
                        allows to limit the set of allowed values. It is useful when you want to restrict user input to
                        a specific set of time periods, for example, to allow only working hours with equally distant
                        time intervals.
                    }
                    @case (7) {
                        Use
                        <code>tuiItemsHandlersProvider</code>
                        to override the default behavior of all
                        <code>InputTime</code>
                        -s below the current DI scope.

                        <p>
                            To customize a specific
                            <code>InputTime</code>
                            , use the input properties
                            <code>[identityMatcher]</code>
                            /
                            <code>[stringify]</code>
                            /
                            <code>disabledItemHandler</code>
                            (inherited from
                            <code>Textfield</code>
                            ).
                        </p>

                        Explore
                        <a
                            target="_blank"
                            tuiLink
                            [routerLink]="routes.Dropdown"
                        >
                            <strong>Dropdown</strong>
                        </a>
                        and
                        <a
                            target="_blank"
                            tuiLink
                            [routerLink]="routes.DataList"
                        >
                            <strong>DataList</strong>
                        </a>
                        documentation pages for more customization options.
                    }
                    @case (8) {
                        <code>TuiValueTransformer</code>
                        is a great opportunity to override default form control's value format without breaking
                        component's internal logic.

                        <p>
                            This example demonstrates how to use
                            <code>string</code>
                            -type instead of default
                            <code>TuiTime</code>
                            .
                        </p>
                    }
                    @case (9) {
                        <p class="details">
                            Add
                            <code>type="time"</code>
                            for
                            <code>&lt;input\xA0/&gt;</code>
                            to enable built-in browser picker
                            <strong>for\xA0mobile\xA0devices</strong>
                            .
                        </p>

                        <p>
                            Touch clock icon to show the picker. Touch other parts of the textfield to show mobile
                            device keyboard.
                        </p>

                        <div
                            appearance="warning"
                            tuiNotification
                        >
                            <strong>Browser support limitations!</strong>

                            <p class="note">
                                IOS devices supports only
                                <code>HH:MM</code>
                                mode.
                            </p>

                            <p class="picker-description">Native picker supports only 24-hour format.</p>
                        </div>
                    }
                    @case (10) {
                        <p class="details">
                            Link your
                            <code>&lt;input\xA0type="time"\xA0/&gt;</code>
                            to a
                            <code>&lt;datalist\xA0/&gt;</code>
                            by
                            <code>list</code>
                            attribute to show a list of suggestions inside native picker.
                        </p>

                        <p>
                            The values provided are suggestions, not requirements: users can select from this predefined
                            list or provide a different value.
                        </p>

                        <div
                            appearance="warning"
                            tuiNotification
                        >
                            <strong>Browser support limitations!</strong>

                            <p class="note">
                                IOS devices does not support
                                <code>&lt;datalist\xA0/&gt;</code>
                                for time picker.
                            </p>
                        </div>
                    }
                    @case (11) {
                        Set
                        <code>[tuiTimeFormat]</code>
                        on
                        <code>&lt;tui-textfield&gt;</code>
                        to share the AM/PM format between the input and the picker.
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
                        placeholder="Pick a time"
                        tuiInputTime
                        [accept]="accept"
                        [formControl]="control"
                        [mode]="mode"
                        [postfix]="postfix"
                        [prefix]="prefix"
                        [readonly]="controlDoc.readonly"
                        [tuiDisabled]="controlDoc.disabled"
                        [tuiTimeFormat]="{dayPeriod: timeFormatDoc.dayPeriod(), separators: timeFormatDoc.separators()}"
                    />
                </tui-textfield>
            </ng-template>
        </tui-doc-demo>
        <table tuiDocAPI>
            <tr
                name="[mode]"
                tuiDocAPIItem
                type="MaskitoTimeMode"
                [items]="modeVariants"
                [(value)]="mode"
            >
                time format mode
            </tr>

            <tr
                name="[prefix]"
                tuiDocAPIItem
                type="string"
                [(value)]="prefix"
            >
                uneditable text
                <strong>before</strong>
                time
            </tr>

            <tr
                name="[postfix]"
                tuiDocAPIItem
                type="string"
                [(value)]="postfix"
            >
                uneditable text
                <strong>after</strong>
                time
            </tr>

            <tr
                name="[accept]"
                tuiDocAPIItem
                type="ReadonlyArray<TuiTime>"
                [items]="acceptVariants"
                [(value)]="accept"
            >
                limited array of allowed
                <code>TuiTime</code>
                values to choose
            </tr>

            <tbody
                #timeFormatDoc
                tuiDocTimeFormat
            ></tbody>

            <tbody
                #textfieldDoc
                tuiDocTextfield
                [hiddenOptions]="['content', 'rows']"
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
