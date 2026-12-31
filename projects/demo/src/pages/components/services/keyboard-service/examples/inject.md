```ts
import {inject} from '@angular/core';
import {TuiKeyboardService} from '@taiga-ui/addon-mobile';

// ...
export class Example {
  private readonly keyboard = inject(TuiKeyboardService);

  toggle(): void {
    this.keyboard.toggle();
  }
}
```
