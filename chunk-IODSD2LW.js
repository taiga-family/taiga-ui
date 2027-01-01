import"./chunk-LQ6M4NCU.js";var o=`<tui-doc-page
    header="EmojiPicker"
    package="EXPERIMENTAL"
    type="components"
>
    <ng-template pageTab>
        @for (example of ['Basic', 'Icons', 'Custom emojis']; track example) {
            <tui-doc-example
                [component]="$index + 1 | tuiComponent"
                [content]="$index + 1 | tuiExample"
                [description]="description"
                [heading]="example"
            />
            <ng-template #description>
                @switch ($index) {
                    @case (0) {
                        Using
                        <a
                            href="https://www.npmjs.com/package/emojibase-data"
                            rel="noreferrer noopener"
                            target="_blank"
                            tuiLink
                        >
                            <code>emojibase-data</code>
                        </a>
                        for metadata. The picker uses Apple Color Emoji where available and falls back to Noto Color
                        Emoji.
                    }
                    @case (1) {
                        Using picker to select an icon
                    }
                    @case (2) {
                        Using custom image assets as icons
                    }
                }
            </ng-template>
        }
    </ng-template>
</tui-doc-page>
`;export{o as default};
