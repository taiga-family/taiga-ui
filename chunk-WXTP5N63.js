import"./chunk-LQ6M4NCU.js";var e=`import {Component, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '@demo/emulate/change-detection';
import {TuiRadio, tuiRadioOptionsProvider} from '@taiga-ui/core';
import {type TuiEmoji, TuiEmojiPicker} from '@taiga-ui/experimental';

const ICONS = {
    Chevrons: [
        'chevron-down',
        'chevron-first',
        'chevron-last',
        'chevron-left',
        'chevron-right',
        'chevron-up',
        'chevrons-down',
        'chevrons-down-up',
        'chevrons-left',
        'chevrons-left-right',
        'chevrons-left-right-ellipsis',
        'chevrons-right',
        'chevrons-right-left',
        'chevrons-up',
        'chevrons-up-down',
        'circle-chevron-down',
        'circle-chevron-left',
        'circle-chevron-right',
        'circle-chevron-up',
        'square-chevron-down',
        'square-chevron-left',
        'square-chevron-right',
        'square-chevron-up',
    ],
    Arrows: [
        'arrow-big-down',
        'arrow-big-down-dash',
        'arrow-big-left',
        'arrow-big-left-dash',
        'arrow-big-right',
        'arrow-big-right-dash',
        'arrow-big-up',
        'arrow-big-up-dash',
        'arrow-down',
        'arrow-down-from-line',
        'arrow-down-left',
        'arrow-down-right',
        'arrow-down-to-dot',
        'arrow-down-to-line',
        'arrow-down-up',
        'arrow-left',
        'arrow-left-from-line',
        'arrow-left-right',
        'arrow-left-to-line',
        'arrow-right',
        'arrow-right-from-line',
        'arrow-right-left',
        'arrow-right-to-line',
        'arrow-up',
        'arrow-up-down',
        'arrow-up-from-dot',
        'arrow-up-from-line',
        'arrow-up-left',
        'arrow-up-right',
        'arrow-up-to-line',
        'arrows-up-from-line',
        'circle-arrow-down',
        'circle-arrow-left',
        'circle-arrow-out-down-left',
        'circle-arrow-out-down-right',
        'circle-arrow-out-up-left',
        'circle-arrow-out-up-right',
        'circle-arrow-right',
        'circle-arrow-up',
        'circle-fading-arrow-up',
        'square-arrow-down',
        'square-arrow-down-left',
        'square-arrow-down-right',
        'square-arrow-left',
        'square-arrow-out-down-left',
        'square-arrow-out-down-right',
        'square-arrow-out-up-left',
        'square-arrow-out-up-right',
        'square-arrow-right',
        'square-arrow-right-enter',
        'square-arrow-right-exit',
        'square-arrow-up',
        'square-arrow-up-left',
        'square-arrow-up-right',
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
                unicode: \`@tui.\${icon}\`,
                label: icon.replaceAll('-', ' '),
                group,
            })),
    );
}
`;export{e as default};
