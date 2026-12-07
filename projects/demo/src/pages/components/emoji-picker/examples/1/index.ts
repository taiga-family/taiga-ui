import {Component, computed, ElementRef, inject, signal, viewChild} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '@demo/emulate/change-detection';
import {
    TuiButton,
    TuiDropdown,
    TuiIcon,
    TuiInput,
    TuiNotificationService,
} from '@taiga-ui/core';
import {
    TUI_EMOJI_PICKER_GROUPS,
    TuiEmojiPicker,
    tuiEmojiPickerOptionsProvider,
} from '@taiga-ui/experimental';
import {TuiTabs} from '@taiga-ui/kit';
import {from, map} from 'rxjs';

@Component({
    imports: [
        FormsModule,
        TuiButton,
        TuiDropdown,
        TuiEmojiPicker,
        TuiIcon,
        TuiInput,
        TuiTabs,
    ],
    templateUrl: './index.html',
    styleUrl: './index.css',
    changeDetection,
    providers: [
        tuiEmojiPickerOptionsProvider(() => ({
            emojis: toSignal(
                from(import('emojibase-data/en/compact.json')).pipe(
                    map(({default: emojis}) => emojis),
                ),
            ),
        })),
    ],
})
export default class Example {
    protected readonly picker = viewChild(TuiEmojiPicker);
    protected readonly el = viewChild(TuiEmojiPicker, {read: ElementRef<HTMLElement>});
    protected readonly alerts = inject(TuiNotificationService);
    protected readonly value = signal('');
    protected readonly groups = inject(TUI_EMOJI_PICKER_GROUPS);
    protected readonly icons = [
        '@tui.smile',
        '@tui.user-round',
        '@tui.paw-print',
        '@tui.utensils',
        '@tui.plane',
        '@tui.trophy',
        '@tui.lightbulb',
        '@tui.shapes',
        '@tui.flag',
    ];

    protected readonly index = computed(() =>
        [...(this.picker()?.visible().values() || [true])].indexOf(true),
    );

    protected scrollTo(index: number): void {
        this.el()
            ?.nativeElement.children.item(index + 1)
            ?.scrollIntoView({block: 'start', behavior: 'smooth', container: 'nearest'});
    }
}
