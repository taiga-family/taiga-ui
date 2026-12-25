import {Directive, type ElementRef, inject} from '@angular/core';
import {EMPTY_CLIENT_RECT} from '@taiga-ui/cdk/constants';
import {tuiPointToClientRect} from '@taiga-ui/cdk/utils/dom';
import {
    tuiAsDriver,
    tuiAsRectAccessor,
    type TuiRectAccessor,
} from '@taiga-ui/core/classes';
import {TuiAnchorDelegate} from '@taiga-ui/core/utils/dom';

import {TUI_HINT_ANCHOR} from './hint-anchor.directive';
import {TuiHintHover} from './hint-hover.directive';

@Directive({
    selector: '[tuiHint][tuiHintPointer]',
    providers: [
        tuiAsRectAccessor(TuiHintPointer),
        tuiAsDriver(TuiHintPointer),
        {provide: TUI_HINT_ANCHOR, useClass: TuiAnchorDelegate},
    ],
    host: {'(mousemove.zoneless)': 'onMove($event)'},
})
export class TuiHintPointer
    extends TuiHintHover
    implements TuiRectAccessor, ElementRef<HTMLElement>
{
    private readonly anchor = inject(TUI_HINT_ANCHOR);
    private currentRect = EMPTY_CLIENT_RECT;

    /** @deprecated Inject {@link TUI_HINT_ANCHOR} instead. */
    public get nativeElement(): HTMLElement {
        return this.anchor.nativeElement;
    }

    public getClientRect(): DOMRect {
        return this.currentRect;
    }

    protected onMove({clientX, clientY}: MouseEvent): void {
        const {top, left} = this.el.getBoundingClientRect();
        const {style} = this.anchor.nativeElement;

        this.currentRect = tuiPointToClientRect(clientX, clientY);
        style.width = '1px';
        style.height = '1px';
        style.top = `calc(anchor(top) + ${clientY - top}px)`;
        style.left = `calc(anchor(left) + ${clientX - left}px)`;
    }
}
