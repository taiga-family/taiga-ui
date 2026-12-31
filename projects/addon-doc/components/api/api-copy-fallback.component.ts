import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {TuiAutoFocus} from '@taiga-ui/cdk/directives/auto-focus';
import {TuiButton} from '@taiga-ui/core/components/button';
import {type TuiDialogContext} from '@taiga-ui/core/portals/dialog';
import {TUI_CANCEL_WORD} from '@taiga-ui/kit/tokens';
import {injectContext} from '@taiga-ui/polymorpheus';

@Component({
    selector: 'tui-doc-api-copy-fallback',
    imports: [TuiAutoFocus, TuiButton],
    template: `
        <textarea
            tuiAutoFocus
            class="t-markup"
            readonly
            rows="12"
            [value]="context.data"
            (focus)="selectAll($event)"
        ></textarea>
        <button
            appearance="secondary"
            size="m"
            tuiButton
            type="button"
            (click)="context.$implicit.complete()"
        >
            {{ cancelWord() }}
        </button>
    `,
    styles: `
        :host {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }

        .t-markup {
            box-sizing: border-box;
            inline-size: 100%;
            margin: 0;
            padding: 0.75rem;
            border-radius: var(--tui-radius-m);
            border: 1px solid var(--tui-border-normal);
            background: var(--tui-background-base-alt);
            color: var(--tui-text-primary);
            font: var(--tui-typography-body-s);
            font-family: var(--tui-font-mono, monospace);
            resize: vertical;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TuiDocApiCopyFallback {
    protected readonly context = injectContext<TuiDialogContext<void, string>>();
    protected readonly cancelWord = inject(TUI_CANCEL_WORD);

    protected selectAll(event: FocusEvent): void {
        (event.target as HTMLTextAreaElement).select();
    }
}
