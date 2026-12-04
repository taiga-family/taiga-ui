import {
    AsyncPipe,
    NgForOf,
    NgIf,
    NgSwitch,
    NgSwitchCase,
    NgSwitchDefault,
} from '@angular/common';
import {RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {TuiAddonDoc} from '@taiga-ui/addon-doc';
import {TuiLink, TuiNotification, TuiTitle} from '@taiga-ui/core';

import {TuiComponentPipe} from './component.pipe';
import {TuiDisabledDirective} from './disabled.directive';
import {TuiExamplePipe} from './example.pipe';

export const TuiDemo = [
    ...TuiAddonDoc,
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    TuiLink,
    TuiNotification,
    TuiTitle,
    NgSwitch,
    NgSwitchCase,
    NgSwitchDefault,
    AsyncPipe,
    NgForOf,
    NgIf,
    TuiComponentPipe,
    TuiExamplePipe,
    TuiDisabledDirective,
] as const;
