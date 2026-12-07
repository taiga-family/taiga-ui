import {type TuiLanguageCore} from '@taiga-ui/i18n/types';

import {TUI_KOREAN_LANGUAGE_COUNTRIES} from './countries';

export const TUI_KOREAN_LANGUAGE_CORE: TuiLanguageCore = {
    months: [
        '1월',
        '2월',
        '3월',
        '4월',
        '5월',
        '6월',
        '7월',
        '8월',
        '9월',
        '10월',
        '11월',
        '12월',
    ],
    close: '닫기',
    back: '뒤로',
    clear: '필드 지우기',
    nothingFoundMessage: '해당하는 항목이 없습니다',
    defaultErrorMessage: '값이 잘못되었습니다',
    spinTexts: ['이전', '다음'],
    shortWeekDays: ['월', '화', '수', '목', '금', '토', '일'],
    countries: TUI_KOREAN_LANGUAGE_COUNTRIES,
};
