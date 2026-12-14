import {type TuiLanguage} from '@taiga-ui/i18n/types';

import {TUI_ENGLISH_LANGUAGE_ADDON_COMMERCE} from './addon-commerce';
import {TUI_ENGLISH_LANGUAGE_ADDON_DOC} from './addon-doc';
import {TUI_ENGLISH_LANGUAGE_ADDON_EDITOR} from './addon-editor';
import {TUI_ENGLISH_LANGUAGE_ADDON_TABLE} from './addon-table';
import {TUI_ENGLISH_LANGUAGE_CORE} from './core';
import {TUI_ENGLISH_LANGUAGE_KIT} from './kit';
import {TUI_ENGLISH_LANGUAGE_LAYOUT} from './layout';

export const TUI_ENGLISH_LANGUAGE: TuiLanguage = {
    name: 'english',
    emojiGroups: [
        'Smileys & Emotion',
        'People & Body',
        'Components',
        'Animals & Nature',
        'Food & Drink',
        'Travel & Places',
        'Activities',
        'Objects',
        'Symbols',
        'Flags',
    ],
    ...TUI_ENGLISH_LANGUAGE_CORE,
    ...TUI_ENGLISH_LANGUAGE_KIT,
    ...TUI_ENGLISH_LANGUAGE_ADDON_TABLE,
    ...TUI_ENGLISH_LANGUAGE_ADDON_COMMERCE,
    ...TUI_ENGLISH_LANGUAGE_ADDON_EDITOR,
    ...TUI_ENGLISH_LANGUAGE_ADDON_DOC,
    ...TUI_ENGLISH_LANGUAGE_LAYOUT,
};
