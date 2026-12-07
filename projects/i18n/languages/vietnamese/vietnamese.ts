import {type TuiLanguage} from '@taiga-ui/i18n/types';

import {TUI_VIETNAMESE_LANGUAGE_ADDON_COMMERCE} from './addon-commerce';
import {TUI_VIETNAMESE_LANGUAGE_ADDON_DOC} from './addon-doc';
import {TUI_VIETNAMESE_LANGUAGE_ADDON_EDITOR} from './addon-editor';
import {TUI_VIETNAMESE_LANGUAGE_ADDON_TABLE} from './addon-table';
import {TUI_VIETNAMESE_LANGUAGE_CORE} from './core';
import {TUI_VIETNAMESE_LANGUAGE_KIT} from './kit';
import {TUI_VIETNAMESE_LANGUAGE_LAYOUT} from './layout';

export const TUI_VIETNAMESE_LANGUAGE: TuiLanguage = {
    name: 'vietnamese',
    emojiGroups: [
        'Mặt cười & cảm xúc',
        'Người & cơ thể',
        'Thành phần',
        'Động vật & thiên nhiên',
        'Thức ăn & đồ uống',
        'Du lịch & địa điểm',
        'Hoạt động',
        'Đồ vật',
        'Ký hiệu',
        'Cờ',
    ],
    ...TUI_VIETNAMESE_LANGUAGE_CORE,
    ...TUI_VIETNAMESE_LANGUAGE_KIT,
    ...TUI_VIETNAMESE_LANGUAGE_ADDON_TABLE,
    ...TUI_VIETNAMESE_LANGUAGE_ADDON_COMMERCE,
    ...TUI_VIETNAMESE_LANGUAGE_ADDON_EDITOR,
    ...TUI_VIETNAMESE_LANGUAGE_ADDON_DOC,
    ...TUI_VIETNAMESE_LANGUAGE_LAYOUT,
};
