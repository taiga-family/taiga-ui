import {
    ChangeDetectionStrategy,
    Component,
    computed,
    contentChild,
    inject,
    input,
    output,
    signal,
} from '@angular/core';
import {
    WaIntersectionObservee,
    WaIntersectionObserverDirective,
} from '@ng-web-apis/intersection-observer';
import {TUI_DEFAULT_MATCHER} from '@taiga-ui/cdk/constants';
import {TuiMapperPipe} from '@taiga-ui/cdk/pipes/mapper';
import {tuiGetClosestFocusable} from '@taiga-ui/cdk/utils/focus';
import {TuiButton} from '@taiga-ui/core/components/button';
import {TuiDropdown, type TuiDropdownDirective} from '@taiga-ui/core/portals/dropdown';
import {TUI_TEXTFIELD_VALUE} from '@taiga-ui/core/tokens';
import {TuiDataGridDirective} from '@taiga-ui/experimental/components/data-grid';
import {TUI_EMOJI_PICKER_GROUPS} from '@taiga-ui/experimental/tokens';
import {type PolymorpheusContent, PolymorpheusOutlet} from '@taiga-ui/polymorpheus';

import {TUI_EMOJI_PICKER_OPTIONS, type TuiEmoji} from './emoji-picker.options';

@Component({
    selector: 'tui-emoji-picker',
    imports: [
        PolymorpheusOutlet,
        TuiButton,
        // eslint-disable-next-line @taiga-ui/experience-next/short-tui-imports
        TuiDataGridDirective,
        TuiDropdown,
        TuiMapperPipe,
        WaIntersectionObservee,
    ],
    templateUrl: './emoji-picker.component.html',
    styleUrl: './emoji-picker.component.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
    hostDirectives: [
        {
            directive: WaIntersectionObserverDirective,
            inputs: ['waIntersectionRootMargin'],
        },
    ],
})
export class TuiEmojiPicker {
    private readonly value = contentChild(TUI_TEXTFIELD_VALUE);
    private readonly options = inject(TUI_EMOJI_PICKER_OPTIONS);
    private readonly items = computed(() => this.emojis() || this.options.emojis() || []);

    protected readonly labels = inject(TUI_EMOJI_PICKER_GROUPS);
    protected readonly groups = computed(
        () =>
            Array.from(new Set(this.items().map(({group}) => group)))
                .filter((group) => group !== 2) // Skip the service group.
                .sort(() => 0), // Places an undefined group last and preserves the order of defined groups.
    );

    protected readonly grouped = computed<Map<PolymorpheusContent, readonly TuiEmoji[]>>(
        (value = this.value()?.() ?? '') =>
            this.groups().reduce(
                (map: Map<PolymorpheusContent, readonly TuiEmoji[]>, current) =>
                    map.set(
                        current,
                        this.items().filter(
                            ({tags = [], unicode, group, label}) =>
                                group === current &&
                                TUI_DEFAULT_MATCHER(tags.concat(unicode, label), value),
                        ),
                    ),
                new Map(),
            ),
    );

    public readonly emojis = input<readonly TuiEmoji[]>();
    public readonly emoji = output<TuiEmoji>();
    public readonly visible = signal(new Map<PolymorpheusContent, boolean>());

    protected getIcon(icon: string): string {
        if (icon.startsWith('@')) {
            return icon;
        }

        return icon.includes('.') ? `@img.${icon}` : `@font.${icon}`;
    }

    protected toSkins({skins = []}: TuiEmoji, group: PolymorpheusContent): TuiEmoji[] {
        return skins.map((skin) => ({...skin, group}));
    }

    protected onKeydown(event: Event, {ref}: TuiDropdownDirective): void {
        const root = ref()?.location.nativeElement;

        if (!root) {
            return;
        }

        event.preventDefault();
        event.stopPropagation();
        tuiGetClosestFocusable({root, initial: root})?.focus();
    }

    protected onIntersection(group: PolymorpheusContent, isIntersecting: boolean): void {
        this.visible.update((visible) => new Map(visible).set(group, isIntersecting));
    }

    protected isVisible(index: number): boolean {
        const items = this.groups();
        const visibility = this.visible();
        const visible = (i: number): boolean => !!visibility.get(items[i]);

        return visible(index) || visible(index - 1) || visible(index + 1);
    }
}
