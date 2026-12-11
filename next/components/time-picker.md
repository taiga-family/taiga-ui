# TimePicker

- **Package**: `EXPERIMENTAL`
- **Type**: components

### Example

```html
<tui-time-picker [mode]="mode" [tuiTimeFormat]="{dayPeriod: timeFormatDoc.dayPeriod(), separators: timeFormatDoc.separators()}" />
```

### API - Inputs

| Property | Type | Description |
|----------|-----|----------|
| [mode] | `MaskitoTimeMode` | unless configured). |
| [(value)] | `TuiTime` | The selected time. Defaults to midnight. Changing a wheel updates its time segment and preserves the
                other segments. |

### Usage Examples

#### Basic

**Template:**
```html
<p>
<time tuiBadge>{{ value() }}</time>
</p>
<tui-time-picker mode="HH:MM:SS.MSS" [(value)]="value" />
<p>
<button size="m" tuiButton type="button" (click)="reset()" > Reset </button>
</p>
```

**TypeScript:**
```ts
import {Component, signal} from '@angular/core';
import {changeDetection} from '@demo/emulate/change-detection';
import {TuiTime} from '@taiga-ui/cdk';
import {TuiButton} from '@taiga-ui/core';
import {TuiTimePicker} from '@taiga-ui/experimental';
import {TuiBadge, tuiTimeFormatProvider} from '@taiga-ui/kit';

@Component({
    imports: [TuiBadge, TuiButton, TuiTimePicker],
    templateUrl: './index.html',
    changeDetection,
    providers: [tuiTimeFormatProvider({dayPeriod: ['AM', 'PM']})],
})
export default class Example {
    protected readonly value = signal(new TuiTime(14, 23));

    protected reset(): void {
        this.value.set(new TuiTime(14, 23));
    }
}
```
