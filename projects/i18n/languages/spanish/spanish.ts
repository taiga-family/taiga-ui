import {type TuiLanguage} from '@taiga-ui/i18n/types';

import {TUI_SPANISH_LANGUAGE_ADDON_COMMERCE} from './addon-commerce';
import {TUI_SPANISH_LANGUAGE_ADDON_DOC} from './addon-doc';
import {TUI_SPANISH_LANGUAGE_ADDON_EDITOR} from './addon-editor';
import {TUI_SPANISH_LANGUAGE_ADDON_TABLE} from './addon-table';
import {TUI_SPANISH_LANGUAGE_CORE} from './core';
import {TUI_SPANISH_LANGUAGE_KIT} from './kit';
import {TUI_SPANISH_LANGUAGE_LAYOUT} from './layout';

export const TUI_SPANISH_LANGUAGE: TuiLanguage = {
    name: 'spanish',
    emojiGroups: [
        'Emoticonos y emociones',
        'Personas y cuerpo',
        'Componentes',
        'Animales y naturaleza',
        'Comida y bebida',
        'Viajes y lugares',
        'Actividades',
        'Objetos',
        'Símbolos',
        'Banderas',
    ],
    ...TUI_SPANISH_LANGUAGE_CORE,
    ...TUI_SPANISH_LANGUAGE_KIT,
    ...TUI_SPANISH_LANGUAGE_ADDON_TABLE,
    ...TUI_SPANISH_LANGUAGE_ADDON_COMMERCE,
    ...TUI_SPANISH_LANGUAGE_ADDON_EDITOR,
    ...TUI_SPANISH_LANGUAGE_ADDON_DOC,
    ...TUI_SPANISH_LANGUAGE_LAYOUT,
};
