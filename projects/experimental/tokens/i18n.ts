import {InjectionToken} from '@angular/core';
import {tuiExtractI18n} from '@taiga-ui/i18n/utils';

export const TUI_EMOJI_PICKER_GROUPS = new InjectionToken(
    ngDevMode ? 'TUI_EMOJI_PICKER_GROUPS' : '',
    {factory: tuiExtractI18n('emojiGroups')},
);
