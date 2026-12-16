import {type TuiLanguage} from '@taiga-ui/i18n/types';

import {TUI_GERMAN_LANGUAGE_ADDON_COMMERCE} from './addon-commerce';
import {TUI_GERMAN_LANGUAGE_ADDON_DOC} from './addon-doc';
import {TUI_GERMAN_LANGUAGE_ADDON_EDITOR} from './addon-editor';
import {TUI_GERMAN_LANGUAGE_ADDON_TABLE} from './addon-table';
import {TUI_GERMAN_LANGUAGE_CORE} from './core';
import {TUI_GERMAN_LANGUAGE_KIT} from './kit';
import {TUI_GERMAN_LANGUAGE_LAYOUT} from './layout';

export const TUI_GERMAN_LANGUAGE: TuiLanguage = {
    name: 'german',
    emojiGroups: [
        'Smileys & Emotionen',
        'Menschen & Körper',
        'Komponenten',
        'Tiere & Natur',
        'Essen & Trinken',
        'Reisen & Orte',
        'Aktivitäten',
        'Gegenstände',
        'Symbole',
        'Flaggen',
    ],
    ...TUI_GERMAN_LANGUAGE_CORE,
    ...TUI_GERMAN_LANGUAGE_KIT,
    ...TUI_GERMAN_LANGUAGE_ADDON_TABLE,
    ...TUI_GERMAN_LANGUAGE_ADDON_COMMERCE,
    ...TUI_GERMAN_LANGUAGE_ADDON_EDITOR,
    ...TUI_GERMAN_LANGUAGE_ADDON_DOC,
    ...TUI_GERMAN_LANGUAGE_LAYOUT,
};
