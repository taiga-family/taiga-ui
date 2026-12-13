import {inject, InjectionToken} from '@angular/core';
import {WA_CSS} from '@ng-web-apis/common';

export const TUI_ANCHOR_SUPPORT = new InjectionToken<boolean>(
    ngDevMode ? 'TUI_ANCHOR_SUPPORT' : '',
    {
        factory: () => {
            const css = inject(WA_CSS);

            return (
                css?.supports('position-visibility', 'anchor-valid') ||
                css?.supports('position-visibility', 'anchors-valid')
            );
        },
    },
);
