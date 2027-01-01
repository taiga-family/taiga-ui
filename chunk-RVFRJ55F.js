import"./chunk-LQ6M4NCU.js";var t=`import {Component, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '@demo/emulate/change-detection';
import {TuiRadio, tuiRadioOptionsProvider} from '@taiga-ui/core';
import {type TuiEmoji, TuiEmojiPicker} from '@taiga-ui/experimental';

const ICONS = {
    Chevrons: [
        '@tui.chevron-down',
        '@tui.chevron-first',
        '@tui.chevron-last',
        '@tui.chevron-left',
        '@tui.chevron-right',
        '@tui.chevron-up',
        '@tui.chevrons-down',
        '@tui.chevrons-down-up',
        '@tui.chevrons-left',
        '@tui.chevrons-left-right',
        '@tui.chevrons-left-right-ellipsis',
        '@tui.chevrons-right',
        '@tui.chevrons-right-left',
        '@tui.chevrons-up',
        '@tui.chevrons-up-down',
        '@tui.circle-chevron-down',
        '@tui.circle-chevron-left',
        '@tui.circle-chevron-right',
        '@tui.circle-chevron-up',
        '@tui.square-chevron-down',
        '@tui.square-chevron-left',
        '@tui.square-chevron-right',
        '@tui.square-chevron-up',
    ],
    Arrows: [
        '@tui.arrow-big-down',
        '@tui.arrow-big-down-dash',
        '@tui.arrow-big-left',
        '@tui.arrow-big-left-dash',
        '@tui.arrow-big-right',
        '@tui.arrow-big-right-dash',
        '@tui.arrow-big-up',
        '@tui.arrow-big-up-dash',
        '@tui.arrow-down',
        '@tui.arrow-down-from-line',
        '@tui.arrow-down-left',
        '@tui.arrow-down-right',
        '@tui.arrow-down-to-dot',
        '@tui.arrow-down-to-line',
        '@tui.arrow-down-up',
        '@tui.arrow-left',
        '@tui.arrow-left-from-line',
        '@tui.arrow-left-right',
        '@tui.arrow-left-to-line',
        '@tui.arrow-right',
        '@tui.arrow-right-from-line',
        '@tui.arrow-right-left',
        '@tui.arrow-right-to-line',
        '@tui.arrow-up',
        '@tui.arrow-up-down',
        '@tui.arrow-up-from-dot',
        '@tui.arrow-up-from-line',
        '@tui.arrow-up-left',
        '@tui.arrow-up-right',
        '@tui.arrow-up-to-line',
        '@tui.arrows-up-from-line',
        '@tui.circle-arrow-down',
        '@tui.circle-arrow-left',
        '@tui.circle-arrow-out-down-left',
        '@tui.circle-arrow-out-down-right',
        '@tui.circle-arrow-out-up-left',
        '@tui.circle-arrow-out-up-right',
        '@tui.circle-arrow-right',
        '@tui.circle-arrow-up',
        '@tui.circle-fading-arrow-up',
        '@tui.square-arrow-down',
        '@tui.square-arrow-down-left',
        '@tui.square-arrow-down-right',
        '@tui.square-arrow-left',
        '@tui.square-arrow-out-down-left',
        '@tui.square-arrow-out-down-right',
        '@tui.square-arrow-out-up-left',
        '@tui.square-arrow-out-up-right',
        '@tui.square-arrow-right',
        '@tui.square-arrow-right-enter',
        '@tui.square-arrow-right-exit',
        '@tui.square-arrow-up',
        '@tui.square-arrow-up-left',
        '@tui.square-arrow-up-right',
    ],
};

@Component({
    imports: [FormsModule, TuiEmojiPicker, TuiRadio],
    templateUrl: './index.html',
    styleUrl: './index.css',
    changeDetection,
    providers: [tuiRadioOptionsProvider({appearance: () => ''})],
})
export default class Example {
    protected readonly color = signal('var(--tui-text-primary)');
    protected readonly emojis: TuiEmoji[] = Object.entries(ICONS).flatMap(
        ([group, icons]) =>
            icons.map((icon) => ({
                unicode: icon,
                label: icon.replace('@tui.', '').replaceAll('-', ' '),
                group,
            })),
    );
}
`;export{t as default};
