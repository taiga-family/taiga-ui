import {Clipboard} from '@angular/cdk/clipboard';
import {DOCUMENT} from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    computed,
    inject,
    input,
    ViewEncapsulation,
} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {
    TUI_DOC_API_COPY_ERROR_TEXT,
    TUI_DOC_API_COPY_MANUAL_TEXT,
} from '@taiga-ui/addon-doc/tokens';
import {tuiGenerateApiCode} from '@taiga-ui/addon-doc/utils';
import {TUI_FALSE_HANDLER} from '@taiga-ui/cdk/constants';
import {TuiButton} from '@taiga-ui/core/components/button';
import {TuiNotificationService} from '@taiga-ui/core/components/notification';
import {TuiDialogService} from '@taiga-ui/core/portals/dialog';
import {tuiHintOptionsProvider} from '@taiga-ui/core/portals/hint';
import {TUI_COPY_TEXTS, TUI_DONE_WORD} from '@taiga-ui/kit/tokens';
import {PolymorpheusComponent} from '@taiga-ui/polymorpheus';
import {map, startWith, Subject, switchMap, timer} from 'rxjs';

import {TuiDocApiCopyFallback} from './api-copy-fallback.component';
import {TuiDocApiCopyRegistry} from './api-copy-registry';

const COPIED_TIMEOUT = 1500;

@Component({
    selector: 'table[tuiDocAPI]',
    imports: [TuiButton],
    templateUrl: './api.template.html',
    styleUrl: './api.style.less',
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [tuiHintOptionsProvider({appearance: 'floating'}), TuiDocApiCopyRegistry],
})
export class TuiDocAPI {
    private readonly clipboard = inject(Clipboard);
    private readonly doc = inject(DOCUMENT);
    private readonly alerts = inject(TuiNotificationService);
    private readonly dialogs = inject(TuiDialogService);
    private readonly copy$ = new Subject<void>();
    private readonly copyTexts = inject(TUI_COPY_TEXTS);
    private readonly doneWord = inject(TUI_DONE_WORD);
    private readonly copyErrorText = inject(TUI_DOC_API_COPY_ERROR_TEXT);
    private readonly copyManualText = inject(TUI_DOC_API_COPY_MANUAL_TEXT);
    private readonly copyRegistry = inject(TuiDocApiCopyRegistry);

    protected readonly copyLabel = computed(() => this.copyTexts()[0]);
    protected readonly copyDoneLabel = computed(() => this.copyTexts()[1]);

    protected readonly copied = toSignal(
        this.copy$.pipe(
            switchMap(() =>
                timer(COPIED_TIMEOUT).pipe(map(TUI_FALSE_HANDLER), startWith(true)),
            ),
        ),
        {initialValue: false},
    );

    public readonly copyTag = input('');
    public readonly copyContent = input('');
    public readonly copyStaticAttributes = input('');

    protected copyConfiguration(): void {
        const tag = this.copyTag();

        if (!tag) {
            return;
        }

        const code = tuiGenerateApiCode(
            tag,
            this.copyRegistry.snapshot().map((item) => ({
                name: item.name(),
                type: item.type(),
                value: item.value(),
            })),
            this.copyContent(),
            this.copyStaticAttributes(),
        );

        if (this.copyToClipboard(code)) {
            this.copy$.next();
            this.alerts
                .open(this.copyTexts()[1], {
                    label: this.doneWord(),
                    appearance: 'positive',
                })
                .subscribe();

            return;
        }

        this.alerts.open(this.copyErrorText(), {appearance: 'negative'}).subscribe();
        this.dialogs
            .open(new PolymorpheusComponent(TuiDocApiCopyFallback), {
                label: this.copyManualText(),
                size: 'm',
                data: code,
            })
            .subscribe();
    }

    private copyToClipboard(text: string): boolean {
        return this.clipboard.copy(text) || this.execCommandCopy(text);
    }

    private execCommandCopy(text: string): boolean {
        let copied = false;

        const listener = (event: ClipboardEvent): void => {
            if (event.clipboardData) {
                event.clipboardData.setData('text/plain', text);
                event.preventDefault();

                copied = true;
            }
        };

        this.doc.addEventListener('copy', listener);

        try {
            return this.doc.execCommand('copy') && copied;
        } catch {
            return false;
        } finally {
            this.doc.removeEventListener('copy', listener);
        }
    }
}
