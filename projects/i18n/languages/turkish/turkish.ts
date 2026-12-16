import {type TuiLanguage} from '@taiga-ui/i18n/types';

import {TUI_TURKISH_LANGUAGE_ADDON_COMMERCE} from './addon-commerce';
import {TUI_TURKISH_LANGUAGE_ADDON_DOC} from './addon-doc';
import {TUI_TURKISH_LANGUAGE_ADDON_EDITOR} from './addon-editor';
import {TUI_TURKISH_LANGUAGE_ADDON_TABLE} from './addon-table';
import {TUI_TURKISH_LANGUAGE_CORE} from './core';
import {TUI_TURKISH_LANGUAGE_KIT} from './kit';
import {TUI_TURKISH_LANGUAGE_LAYOUT} from './layout';

export const TUI_TURKISH_LANGUAGE: TuiLanguage = {
    name: 'turkish',
    emojiGroups: [
        'Gülen yüzler ve duygular',
        'İnsanlar ve vücut',
        'Bileşenler',
        'Hayvanlar ve doğa',
        'Yiyecek ve içecek',
        'Seyahat ve yerler',
        'Etkinlikler',
        'Nesneler',
        'Semboller',
        'Bayraklar',
    ],
    ...TUI_TURKISH_LANGUAGE_CORE,
    ...TUI_TURKISH_LANGUAGE_KIT,
    ...TUI_TURKISH_LANGUAGE_ADDON_TABLE,
    ...TUI_TURKISH_LANGUAGE_ADDON_COMMERCE,
    ...TUI_TURKISH_LANGUAGE_ADDON_EDITOR,
    ...TUI_TURKISH_LANGUAGE_ADDON_DOC,
    ...TUI_TURKISH_LANGUAGE_LAYOUT,
};
