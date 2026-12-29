import {DOCUMENT} from '@angular/common';
import {Directive, inject, input, type OnChanges} from '@angular/core';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {WaResizeObserverService} from '@ng-web-apis/resize-observer';
import {svgNodeFilter} from '@taiga-ui/cdk/constants';
import {tuiCreateOptions} from '@taiga-ui/cdk/utils/di';
import {tuiInjectElement} from '@taiga-ui/cdk/utils/dom';
import {tuiPx} from '@taiga-ui/cdk/utils/miscellaneous';

export const [TUI_HIGHLIGHT_OPTIONS, tuiHighlightOptionsProvider] = tuiCreateOptions({
    highlightColor: 'var(--tui-service-selection-background)',
});

@Directive({
    selector: '[tuiHighlight]',
    providers: [WaResizeObserverService],
    host: {
        '[style.position]': '"relative"',
        '[style.z-index]': '0',
    },
})
export class TuiHighlight implements OnChanges {
    private readonly el = tuiInjectElement();
    private readonly options = inject(TUI_HIGHLIGHT_OPTIONS);
    private readonly doc = inject(DOCUMENT);
    private readonly highlight = this.setUpHighlight();

    private readonly treeWalker = this.doc.createTreeWalker(
        this.el,
        NodeFilter.SHOW_TEXT,
        svgNodeFilter,
    );

    public readonly tuiHighlight = input('');
    public readonly tuiHighlightColor = input(this.options.highlightColor);

    constructor() {
        inject(WaResizeObserverService, {self: true})
            .pipe(takeUntilDestroyed())
            .subscribe(() => this.updateStyles());
    }

    public ngOnChanges(): void {
        this.updateStyles();
    }

    protected get match(): boolean {
        return this.findMatch(this.el.textContent) !== null;
    }

    private updateStyles(): void {
        this.highlight.style.display = 'none';

        if (!this.match) {
            return;
        }

        this.treeWalker.currentNode = this.el;

        do {
            const match = this.findMatch(this.treeWalker.currentNode.nodeValue);

            if (!match) {
                continue;
            }

            const range = this.doc.createRange();

            range.setStart(this.treeWalker.currentNode, match.start);
            range.setEnd(this.treeWalker.currentNode, match.end);

            const hostRect = this.el.getBoundingClientRect();
            const {left, top, width, height} = range.getBoundingClientRect();
            const {style} = this.highlight;

            style.background = this.tuiHighlightColor();
            style.left = tuiPx(left - hostRect.left);
            style.top = tuiPx(top - hostRect.top);
            style.width = tuiPx(width);
            style.height = tuiPx(height);
            style.display = 'block';

            return;
        } while (this.treeWalker.nextNode());
    }

    private findMatch(source: string | null): {start: number; end: number} | null {
        const query = this.tuiHighlight().toLowerCase();

        if (!source || !query) {
            return null;
        }

        const normalized = source.toLowerCase();
        const start = normalized.indexOf(query);

        if (start === -1) {
            return null;
        }

        const end = start + query.length;

        if (normalized.length === source.length) {
            return {start, end};
        }

        // Lowercasing can expand a character (e.g. İ → i + combining dot).
        // Translate the normalized UTF-16 offsets back to the original text.
        let originalOffset = 0;
        let normalizedOffset = 0;
        let originalStart = 0;

        for (const character of source) {
            const nextNormalized = normalizedOffset + character.toLowerCase().length;
            const nextOriginal = originalOffset + character.length;

            if (start >= normalizedOffset && start < nextNormalized) {
                originalStart = originalOffset;
            }

            if (end <= nextNormalized) {
                return {start: originalStart, end: nextOriginal};
            }

            originalOffset = nextOriginal;
            normalizedOffset = nextNormalized;
        }

        return null;
    }

    private setUpHighlight(): HTMLElement {
        const highlight = this.doc.createElement('div');
        const {style} = highlight;

        style.background = this.options.highlightColor;
        style.zIndex = '-1';
        style.position = 'absolute';
        this.el.appendChild(highlight);

        return highlight;
    }
}
