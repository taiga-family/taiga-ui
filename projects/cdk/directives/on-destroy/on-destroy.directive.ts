import {Directive, type OnDestroy, output} from '@angular/core';

@Directive({selector: '[tuiOnDestroy]'})
export class TuiOnDestroy implements OnDestroy {
    public readonly tuiOnDestroy = output();

    public ngOnDestroy(): void {
        this.tuiOnDestroy.emit();
    }
}
