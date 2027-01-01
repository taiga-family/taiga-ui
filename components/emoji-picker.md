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
        '@tui.chevron-down',
        '@tui.chevron-first',
        '@tui.chevron-last',
        '@tui.chevron-left',
        '@tui.chevron-right',
        '@tui.chevron-up',
        '@tui.chevrons-down',
        '@tui.chevrons-down-up',
        '@tui.chevrons-left',
        '@tui.chevrons-left-right',
        '@tui.chevrons-left-right-ellipsis',
        '@tui.chevrons-right',
        '@tui.chevrons-right-left',
        '@tui.chevrons-up',
        '@tui.chevrons-up-down',
        '@tui.circle-chevron-down',
        '@tui.circle-chevron-left',
        '@tui.circle-chevron-right',
        '@tui.circle-chevron-up',
        '@tui.square-chevron-down',
        '@tui.square-chevron-left',
        '@tui.square-chevron-right',
        '@tui.square-chevron-up',
    ],
    Arrows: [
        '@tui.arrow-big-down',
        '@tui.arrow-big-down-dash',
        '@tui.arrow-big-left',
        '@tui.arrow-big-left-dash',
        '@tui.arrow-big-right',
        '@tui.arrow-big-right-dash',
        '@tui.arrow-big-up',
        '@tui.arrow-big-up-dash',
        '@tui.arrow-down',
        '@tui.arrow-down-from-line',
        '@tui.arrow-down-left',
        '@tui.arrow-down-right',
        '@tui.arrow-down-to-dot',
        '@tui.arrow-down-to-line',
        '@tui.arrow-down-up',
        '@tui.arrow-left',
        '@tui.arrow-left-from-line',
        '@tui.arrow-left-right',
        '@tui.arrow-left-to-line',
        '@tui.arrow-right',
        '@tui.arrow-right-from-line',
        '@tui.arrow-right-left',
        '@tui.arrow-right-to-line',
        '@tui.arrow-up',
        '@tui.arrow-up-down',
        '@tui.arrow-up-from-dot',
        '@tui.arrow-up-from-line',
        '@tui.arrow-up-left',
        '@tui.arrow-up-right',
        '@tui.arrow-up-to-line',
        '@tui.arrows-up-from-line',
        '@tui.circle-arrow-down',
        '@tui.circle-arrow-left',
        '@tui.circle-arrow-out-down-left',
        '@tui.circle-arrow-out-down-right',
        '@tui.circle-arrow-out-up-left',
        '@tui.circle-arrow-out-up-right',
        '@tui.circle-arrow-right',
        '@tui.circle-arrow-up',
        '@tui.circle-fading-arrow-up',
        '@tui.square-arrow-down',
        '@tui.square-arrow-down-left',
        '@tui.square-arrow-down-right',
        '@tui.square-arrow-left',
        '@tui.square-arrow-out-down-left',
        '@tui.square-arrow-out-down-right',
        '@tui.square-arrow-out-up-left',
        '@tui.square-arrow-out-up-right',
        '@tui.square-arrow-right',
        '@tui.square-arrow-right-enter',
        '@tui.square-arrow-right-exit',
        '@tui.square-arrow-up',
        '@tui.square-arrow-up-left',
        '@tui.square-arrow-up-right',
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
                unicode: icon,
                label: icon.replace('@tui.', '').replaceAll('-', ' '),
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
