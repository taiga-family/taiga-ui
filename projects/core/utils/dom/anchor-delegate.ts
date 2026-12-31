import {DOCUMENT} from '@angular/common';
import {
    afterNextRender,
    DestroyRef,
    type ElementRef,
    inject,
    Injectable,
} from '@angular/core';
import {tuiInjectElement} from '@taiga-ui/cdk/utils/dom';
import {tuiGenerateId} from '@taiga-ui/cdk/utils/miscellaneous';
import {TuiPopupService} from '@taiga-ui/core/portals/popup';

const STYLE: Partial<CSSStyleDeclaration> = {position: 'fixed', pointerEvents: 'none'};

@Injectable()
export class TuiAnchorDelegate implements ElementRef<HTMLElement> {
    private readonly delegate = createAnchor();

    constructor() {
        inject(DestroyRef).onDestroy(() => this.delegate.anchor.remove());
    }

    public get nativeElement(): HTMLElement {
        const {anchor, attach} = this.delegate;

        if (!anchor.isConnected) {
            attach();
        }

        return anchor;
    }
}

/** @deprecated Use {@link TuiAnchorDelegate} instead. */
export function tuiAnchorDelegate(
    styles: Partial<CSSStyleDeclaration> = {},
): HTMLElement {
    const {anchor, attach} = createAnchor(styles);

    afterNextRender(attach);

    return anchor;
}

function createAnchor(styles: Partial<CSSStyleDeclaration> = {}): {
    anchor: HTMLElement;
    attach(): void;
} {
    const el = tuiInjectElement();
    const popups = inject(TuiPopupService);
    const anchor = inject(DOCUMENT).createElement('tui-anchor');
    const attach = (): void => {
        const anchorName = `--${tuiGenerateId()}`;
        const positionAnchor = el.dataset.tuiAnchor;

        Object.assign(anchor.style, {...STYLE, ...styles, positionAnchor, anchorName});
        anchor.dataset.tuiAnchor = anchorName;
        popups.add(anchor);
    };

    return {anchor, attach};
}
