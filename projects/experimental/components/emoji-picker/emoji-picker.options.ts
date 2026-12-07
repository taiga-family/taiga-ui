import {type Signal, signal} from '@angular/core';
import {tuiCreateOptions} from '@taiga-ui/cdk/utils/di';
import {type PolymorpheusContent} from '@taiga-ui/polymorpheus';

export interface TuiEmoji {
    readonly unicode: string;
    readonly label: string;
    readonly group?: PolymorpheusContent;
    readonly tags?: readonly string[];
    readonly skins?: readonly TuiEmoji[];
}

export interface TuiEmojiPickerOptions {
    readonly emojis: Signal<readonly TuiEmoji[] | undefined>;
}

export const [TUI_EMOJI_PICKER_OPTIONS, tuiEmojiPickerOptionsProvider] =
    tuiCreateOptions<TuiEmojiPickerOptions>({emojis: signal([])});
