import {type TuiLanguage} from '@taiga-ui/i18n/types';

import {TUI_POLISH_LANGUAGE_ADDON_COMMERCE} from './addon-commerce';
import {TUI_POLISH_LANGUAGE_ADDON_DOC} from './addon-doc';
import {TUI_POLISH_LANGUAGE_ADDON_EDITOR} from './addon-editor';
import {TUI_POLISH_LANGUAGE_ADDON_TABLE} from './addon-table';
import {TUI_POLISH_LANGUAGE_CORE} from './core';
import {TUI_POLISH_LANGUAGE_KIT} from './kit';
import {TUI_POLISH_LANGUAGE_LAYOUT} from './layout';

export const TUI_POLISH_LANGUAGE: TuiLanguage = {
    name: 'polish',
    emojiGroups: [
        'Buźki & emocje',
        'Ludzie & ciało',
        'Składniki',
        'Zwierzęta & przyroda',
        'Jedzenie i picie',
        'Podróże & miejsca',
        'Aktywność',
        'Przedmioty',
        'Symbole',
        'Flagi',
    ],
    ...TUI_POLISH_LANGUAGE_CORE,
    ...TUI_POLISH_LANGUAGE_KIT,
    ...TUI_POLISH_LANGUAGE_ADDON_TABLE,
    ...TUI_POLISH_LANGUAGE_ADDON_COMMERCE,
    ...TUI_POLISH_LANGUAGE_ADDON_EDITOR,
    ...TUI_POLISH_LANGUAGE_ADDON_DOC,
    ...TUI_POLISH_LANGUAGE_LAYOUT,
};
