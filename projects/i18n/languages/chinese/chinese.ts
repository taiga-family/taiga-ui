import {type TuiLanguage} from '@taiga-ui/i18n/types';

import {TUI_CHINESE_LANGUAGE_ADDON_COMMERCE} from './addon-commerce';
import {TUI_CHINESE_LANGUAGE_ADDON_DOC} from './addon-doc';
import {TUI_CHINESE_LANGUAGE_ADDON_EDITOR} from './addon-editor';
import {TUI_CHINESE_LANGUAGE_ADDON_TABLE} from './addon-table';
import {TUI_CHINESE_LANGUAGE_CORE} from './core';
import {TUI_CHINESE_LANGUAGE_KIT} from './kit';
import {TUI_CHINESE_LANGUAGE_LAYOUT} from './layout';

export const TUI_CHINESE_LANGUAGE: TuiLanguage = {
    name: 'chinese',
    emojiGroups: [
        '笑脸与情感',
        '人与身体',
        '组件',
        '动物与自然',
        '食物与饮料',
        '旅行与地点',
        '活动',
        '物品',
        '符号',
        '旗帜',
    ],
    ...TUI_CHINESE_LANGUAGE_CORE,
    ...TUI_CHINESE_LANGUAGE_KIT,
    ...TUI_CHINESE_LANGUAGE_ADDON_TABLE,
    ...TUI_CHINESE_LANGUAGE_ADDON_COMMERCE,
    ...TUI_CHINESE_LANGUAGE_ADDON_EDITOR,
    ...TUI_CHINESE_LANGUAGE_ADDON_DOC,
    ...TUI_CHINESE_LANGUAGE_LAYOUT,
};
