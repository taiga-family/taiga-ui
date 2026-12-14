import {type TuiLanguage} from '@taiga-ui/i18n/types';

import {TUI_MALAY_LANGUAGE_ADDON_COMMERCE} from './addon-commerce';
import {TUI_MALAY_LANGUAGE_ADDON_DOC} from './addon-doc';
import {TUI_MALAY_LANGUAGE_ADDON_EDITOR} from './addon-editor';
import {TUI_MALAY_LANGUAGE_ADDON_TABLE} from './addon-table';
import {TUI_MALAY_LANGUAGE_CORE} from './core';
import {TUI_MALAY_LANGUAGE_KIT} from './kit';
import {TUI_MALAY_LANGUAGE_LAYOUT} from './layout';

export const TUI_MALAY_LANGUAGE: TuiLanguage = {
    name: 'malay',
    emojiGroups: [
        'Senyuman & emosi',
        'Orang & badan',
        'Komponen',
        'Haiwan & alam semula jadi',
        'Makanan & minuman',
        'Perjalanan & tempat',
        'Aktiviti',
        'Objek',
        'Simbol',
        'Bendera',
    ],
    ...TUI_MALAY_LANGUAGE_CORE,
    ...TUI_MALAY_LANGUAGE_KIT,
    ...TUI_MALAY_LANGUAGE_ADDON_TABLE,
    ...TUI_MALAY_LANGUAGE_ADDON_COMMERCE,
    ...TUI_MALAY_LANGUAGE_ADDON_EDITOR,
    ...TUI_MALAY_LANGUAGE_ADDON_DOC,
    ...TUI_MALAY_LANGUAGE_LAYOUT,
};
