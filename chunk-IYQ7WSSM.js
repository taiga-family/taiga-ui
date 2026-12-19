import"./chunk-LQ6M4NCU.js";var t=`<tui-doc-page
    header="TabBar"
    package="ADDON-MOBILE"
    type="components"
>
    <ng-template pageTab>
        <p>Component for creating mobile navigation.</p>

        @for (example of examples; track example) {
            <tui-doc-example
                [component]="$index + 1 | tuiComponent"
                [content]="$index + 1 | tuiExample"
                [description]="description"
                [fullsize]="$index === 4 || $index === 5"
                [heading]="example"
            />

            <ng-template #description>
                @switch ($index) {
                    @case (0) {
                        <label tuiLabel>
                            <input
                                tuiCheckbox
                                type="checkbox"
                                [(ngModel)]="fixed"
                            />
                            Fixed
                        </label>
                        <tui-tab-bar-example
                            *tuiPopup="fixed"
                            class="t-fixed"
                        />
                    }
                    @case (1) {
                        If you use
                        <code>routerLink</code>
                        you must also add
                        <code>routerLinkActive</code>
                        directive.
                    }
                    @case (3) {
                        When there are no
                        <code>TabBarItem</code>
                        children, the component shows skeleton for 4 items
                    }
                    @case (4) {
                        <p>
                            To enable the liquid-glass mode on iOS devices, specify the option in
                            <code>provideTaiga(&#123;apis: &#123;liquidGlass: true&#125;&#125;)</code>
                        </p>
                        <p>
                            To fade the content scrolled underneath the tab bar, apply the
                            <code>tui-liquid-glass_overlay</code>
                            class to the tab bar or any of its ancestors.
                        </p>
                        <label tuiLabel>
                            <input
                                tuiCheckbox
                                type="checkbox"
                                [(ngModel)]="fixedLiquid"
                            />
                            Fixed
                        </label>
                        <tui-tab-bar-example-liquid
                            *tuiPopup="fixedLiquid"
                            class="t-fixed"
                        />
                    }
                    @case (5) {
                        <p>
                            With more than three items the tab bar grows wider, but its width is capped rather than
                            stretching to the full width of the screen; with fewer it stays a compact, centered pill.
                        </p>
                        <label tuiLabel>
                            <input
                                tuiCheckbox
                                type="checkbox"
                                [(ngModel)]="fixedLiquidFull"
                            />
                            Fixed
                        </label>
                        <tui-tab-bar-example-liquid-full
                            *tuiPopup="fixedLiquidFull"
                            class="t-fixed"
                        />
                    }
                    @case (6) {
                        <p>
                            On Android devices the tab bar takes on its updated appearance once the liquid-glass option
                            is enabled in
                            <code>provideTaiga(&#123;apis: &#123;liquidGlass: true&#125;&#125;)</code>
                        </p>
                        <label tuiLabel>
                            <input
                                tuiCheckbox
                                type="checkbox"
                                [(ngModel)]="fixedLiquidAndroid"
                            />
                            Fixed
                        </label>
                        <tui-tab-bar-example-liquid-android
                            *tuiPopup="fixedLiquidAndroid"
                            class="t-fixed"
                        />
                    }
                }
            </ng-template>
        }
    </ng-template>
</tui-doc-page>
`;export{t as default};
