# EmojiPicker

- **Package**: `EXPERIMENTAL`
- **Type**: components

Using
[`emojibase-data`](https://www.npmjs.com/package/emojibase-data)
for metadata. The picker uses Apple Color Emoji where available and falls back to Noto Color
Emoji.

Using picker to select an icon

Using custom image assets as icons

### Usage Examples

#### Basic

Using `emojibase-data` for metadata. The picker uses Apple Color Emoji where available and falls back to Noto Color Emoji.

**Template:**
```html
<button tuiButton tuiDropdown tuiDropdownAuto type="button" > Show picker <tui-emoji-picker *tuiDropdown="let close" waIntersectionRootMargin="-101px 0px 0px 0px" (emoji)="alerts.open($event.unicode).subscribe(); close()" >
<header #header>
<tui-tabs size="m" [activeItemIndex]="index()" > @for (icon of icons; track $index) { <button tuiTab (click.stop)="scrollTo($index, header)" >
<tui-icon [icon]="icon" /> {{ groups()?.[$index < 2 ? $index : $index + 1] }} </button> } </tui-tabs>
<tui-textfield iconStart="@tui.search" tuiTextfieldSize="m" >
<input placeholder="Search emoji" tuiInput [(ngModel)]="value" />
</tui-textfield>
</header>
</tui-emoji-picker>
</button>
```

**TypeScript:**
```ts
import {Component, computed, inject, signal, viewChild} from '@angular/core';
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

    protected scrollTo(index: number, header: HTMLElement): void {
        const group = header.parentElement?.children.item(index + 1);
        const top = group?.getBoundingClientRect().top ?? 0;
        const {bottom} = header.getBoundingClientRect();

        header.closest('tui-dropdown')?.scrollBy({top: top - bottom, behavior: 'smooth'});
    }
}
```

**CSS:**
```css
@import url('https://fonts.googleapis.com/css2?family=Noto+Color+Emoji&display=swap');

header {
    position: sticky;
    z-index: 2;
    inset-block-start: 0;
    padding: 0 0.25rem 0.25rem;
    background: var(--tui-background-elevation-1);

    button {
        font-size: 0;
    }
}

tui-emoji-picker {
    --tui-font-icon: 'Apple Color Emoji', 'Noto Color Emoji', sans-serif;

    inline-size: 20rem;
    inset-block-start: 6.25rem;
    background: var(--tui-background-elevation-1);
}

tui-textfield {
    margin-block-start: 0.5rem;
}
```

#### Icons

Using picker to select an icon

**Template:**
```html
<fieldset>
<legend>Color</legend>
<label>
<input name="color" tuiRadio type="radio" value="var(--tui-text-primary)" [style.background]="'var(--tui-text-primary)'" [(ngModel)]="color" /> Primary </label>
<label>
<input name="color" tuiRadio type="radio" value="var(--tui-text-action)" [style.background]="'var(--tui-text-action)'" [(ngModel)]="color" /> Action </label>
<label>
<input name="color" tuiRadio type="radio" value="var(--tui-text-negative)" [style.background]="'var(--tui-text-negative)'" [(ngModel)]="color" /> Negative </label>
<label>
<input name="color" tuiRadio type="radio" value="var(--tui-text-positive)" [style.background]="'var(--tui-text-positive)'" [(ngModel)]="color" /> Positive </label>
<label>
<input name="color" tuiRadio type="radio" value="var(--tui-background-accent-2)" [style.background]="'var(--tui-background-accent-2)'" [(ngModel)]="color" /> Accent </label>
</fieldset>
<tui-emoji-picker [emojis]="emojis" [style.color]="color()" />
```

**TypeScript:**
```ts
import {Component, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '@demo/emulate/change-detection';
import {TuiRadio, tuiRadioOptionsProvider} from '@taiga-ui/core';
import {type TuiEmoji, TuiEmojiPicker} from '@taiga-ui/experimental';

const ICONS = {
    Chevrons: [
        'chevron-down',
        'chevron-first',
        'chevron-last',
        'chevron-left',
        'chevron-right',
        'chevron-up',
        'chevrons-down',
        'chevrons-down-up',
        'chevrons-left',
        'chevrons-left-right',
        'chevrons-left-right-ellipsis',
        'chevrons-right',
        'chevrons-right-left',
        'chevrons-up',
        'chevrons-up-down',
        'circle-chevron-down',
        'circle-chevron-left',
        'circle-chevron-right',
        'circle-chevron-up',
        'square-chevron-down',
        'square-chevron-left',
        'square-chevron-right',
        'square-chevron-up',
    ],
    Arrows: [
        'arrow-big-down',
        'arrow-big-down-dash',
        'arrow-big-left',
        'arrow-big-left-dash',
        'arrow-big-right',
        'arrow-big-right-dash',
        'arrow-big-up',
        'arrow-big-up-dash',
        'arrow-down',
        'arrow-down-from-line',
        'arrow-down-left',
        'arrow-down-right',
        'arrow-down-to-dot',
        'arrow-down-to-line',
        'arrow-down-up',
        'arrow-left',
        'arrow-left-from-line',
        'arrow-left-right',
        'arrow-left-to-line',
        'arrow-right',
        'arrow-right-from-line',
        'arrow-right-left',
        'arrow-right-to-line',
        'arrow-up',
        'arrow-up-down',
        'arrow-up-from-dot',
        'arrow-up-from-line',
        'arrow-up-left',
        'arrow-up-right',
        'arrow-up-to-line',
        'arrows-up-from-line',
        'circle-arrow-down',
        'circle-arrow-left',
        'circle-arrow-out-down-left',
        'circle-arrow-out-down-right',
        'circle-arrow-out-up-left',
        'circle-arrow-out-up-right',
        'circle-arrow-right',
        'circle-arrow-up',
        'circle-fading-arrow-up',
        'square-arrow-down',
        'square-arrow-down-left',
        'square-arrow-down-right',
        'square-arrow-left',
        'square-arrow-out-down-left',
        'square-arrow-out-down-right',
        'square-arrow-out-up-left',
        'square-arrow-out-up-right',
        'square-arrow-right',
        'square-arrow-right-enter',
        'square-arrow-right-exit',
        'square-arrow-up',
        'square-arrow-up-left',
        'square-arrow-up-right',
    ],
};

@Component({
    imports: [FormsModule, TuiEmojiPicker, TuiRadio],
    templateUrl: './index.html',
    styleUrl: './index.css',
    changeDetection,
    providers: [tuiRadioOptionsProvider({appearance: () => ''})],
})
export default class Example {
    protected readonly color = signal('var(--tui-text-primary)');
    protected readonly emojis: TuiEmoji[] = Object.entries(ICONS).flatMap(
        ([group, icons]) =>
            icons.map((icon) => ({
                unicode: `@tui.${icon}`,
                label: icon.replaceAll('-', ' '),
                group,
            })),
    );
}
```

**CSS:**
```css
fieldset {
    display: flex;
    gap: 0.5rem;
    padding: 0 0.625rem;
    margin: 0;
    border: 0;
}

legend {
    color: var(--tui-text-secondary);
    font: var(--tui-typography-body-s);
    font-weight: bold;
    padding: 0.5rem 0;
}

label {
    font-size: 0;
}

input {
    color: var(--tui-background-base);
}
```

#### Custom emojis

Using custom image assets as icons

**Template:**
```html
<tui-emoji-picker [emojis]="emojis" />
```

**TypeScript:**
```ts
import {Component} from '@angular/core';
import {changeDetection} from '@demo/emulate/change-detection';
import {type TuiEmoji, TuiEmojiPicker} from '@taiga-ui/experimental';

@Component({
    imports: [TuiEmojiPicker],
    templateUrl: './index.html',
    changeDetection,
})
export default class Example {
    protected readonly emojis: TuiEmoji[] = [
        {unicode: 'assets/images/taiga.svg', label: 'Taiga UI', group: 'Custom emojis'},
        {unicode: 'assets/icons/angular.svg', label: 'Angular', group: 'Custom emojis'},
        {unicode: 'assets/icons/ts.svg', label: 'TypeScript', group: 'Custom emojis'},
        {unicode: 'assets/images/avatar.jpg', label: 'Avatar', group: 'Custom emojis'},
        {
            unicode: 'assets/images/party-parrot.gif',
            label: 'Party Parrot',
            group: 'Custom emojis',
        },
    ];
}
```
