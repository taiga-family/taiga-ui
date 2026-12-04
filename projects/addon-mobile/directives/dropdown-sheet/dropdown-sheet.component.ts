import {
    ChangeDetectionStrategy,
    Component,
    inject,
    TemplateRef,
    viewChild,
} from '@angular/core';
import {takeUntilDestroyed, toObservable} from '@angular/core/rxjs-interop';
import {TuiSheetDialogService} from '@taiga-ui/addon-mobile/components/sheet-dialog';
import {tuiIfMap} from '@taiga-ui/cdk/observables';
import {
    TuiDropdownClose,
    TuiDropdownDirective,
    TuiDropdownOpen,
} from '@taiga-ui/core/portals/dropdown';
import {PolymorpheusOutlet} from '@taiga-ui/polymorpheus';
import {finalize} from 'rxjs';

import {TuiDropdownSheet} from './dropdown-sheet.directive';

@Component({
    imports: [PolymorpheusOutlet],
    template: `
        <ng-template>
            <ng-container
                *polymorpheusOutlet="dropdown.content() as text; context: context"
            >
                {{ text }}
            </ng-container>
        </ng-template>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TuiDropdownSheetComponent {
    private readonly content = viewChild(TemplateRef);
    private readonly dialogs = inject(TuiSheetDialogService);
    private readonly directive = inject(TuiDropdownSheet);
    private readonly open = inject(TuiDropdownOpen, {optional: true});
    private readonly close = inject(TuiDropdownClose, {optional: true});

    protected readonly dropdown = inject(TuiDropdownDirective);
    protected readonly context = {$implicit: (): void => this.dropdown.toggle(false)};

    protected readonly sub = toObservable(this.content)
        .pipe(
            tuiIfMap((content) => {
                if (this.close) {
                    this.close.closeOnOutsideInteraction = false;
                }

                // The sheet joins the zone of the focused element, but Safari doesn't focus buttons on click
                this.open?.nativeElement.focus({preventScroll: true});

                return this.dialogs.open(content, this.directive.tuiDropdownSheet()).pipe(
                    finalize(() => {
                        this.dropdown.toggle(false);

                        if (this.close) {
                            this.close.closeOnOutsideInteraction = true;
                        }
                    }),
                );
            }),
            takeUntilDestroyed(),
        )
        .subscribe();
}
