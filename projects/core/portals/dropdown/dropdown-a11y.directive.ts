import {Directive, effect, inject, input} from '@angular/core';
import {tuiIsFocusable} from '@taiga-ui/cdk/utils/focus';
import {tuiGenerateId} from '@taiga-ui/cdk/utils/miscellaneous';

import {TuiDropdownDirective} from './dropdown.directive';
import {TUI_DROPDOWN_HOST} from './dropdown.providers';

@Directive({selector: '[tuiDropdownA11y]'})
export class TuiDropdownA11y {
    private readonly id = tuiGenerateId();
    private readonly host = inject(TUI_DROPDOWN_HOST);
    private readonly dropdown = inject(TuiDropdownDirective);

    public readonly tuiDropdownRole = input('listbox');

    protected readonly sync = effect(() => {
        const content = this.dropdown.content();
        const dropdown = this.dropdown.ref();
        const host = this.host.nativeElement;

        const role = this.tuiDropdownRole();

        dropdown?.location.nativeElement.setAttribute('id', this.id);
        dropdown?.location.nativeElement.setAttribute('role', role);

        if (
            content &&
            (tuiIsFocusable(host) || host.matches(':disabled') || host.hasAttribute('role'))
        ) {
            host.setAttribute('aria-expanded', String(!!dropdown));
            host.setAttribute('aria-controls', this.id);
            host.setAttribute('aria-haspopup', role);

            return;
        }

        host.removeAttribute('aria-expanded');
        host.removeAttribute('aria-controls');
        host.removeAttribute('aria-haspopup');
    });
}
