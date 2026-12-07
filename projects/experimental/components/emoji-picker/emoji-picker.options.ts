import {type Signal, signal} from '@angular/core';
import {type TuiStringHandler} from '@taiga-ui/cdk/types';
import {tuiCreateOptions} from '@taiga-ui/cdk/utils/di';
import {tuiIsNumber} from '@taiga-ui/cdk/utils/miscellaneous';
import {type PolymorpheusContent} from '@taiga-ui/polymorpheus';

const ICONS = [
    '@tui.smile',
    '@tui.user-round',
    '@tui.puzzle',
    '@tui.paw-print',
    '@tui.utensils',
    '@tui.plane',
    '@tui.trophy',
    '@tui.lightbulb',
    '@tui.shapes',
    '@tui.flag',
] as const;

export interface TuiEmoji {
    readonly unicode: string;
    readonly label: string;
    readonly group?: PolymorpheusContent;
    readonly tags?: readonly string[];
    readonly skins?: readonly TuiEmoji[];
}

export interface TuiEmojiPickerOptions {
    readonly emojis: Signal<readonly TuiEmoji[] | undefined>;
    readonly icons: TuiStringHandler<PolymorpheusContent>;
}

export const [TUI_EMOJI_PICKER_OPTIONS, tuiEmojiPickerOptionsProvider] =
    tuiCreateOptions<TuiEmojiPickerOptions>({
        emojis: signal([]),
        icons: (group) => (tuiIsNumber(group) && ICONS[group]) || '',
    });
