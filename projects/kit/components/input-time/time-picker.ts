import {Directive, inject, input, model} from '@angular/core';
import {type MaskitoTimeMode} from '@maskito/kit';
import {TuiTime} from '@taiga-ui/cdk/date-time';

import {TUI_INPUT_TIME_OPTIONS} from './input-time.options';

// TODO: add min/max/step: https://github.com/taiga-family/taiga-ui/issues/15632
@Directive()
export abstract class AbstractTuiTimePicker {
    public readonly mode = input<MaskitoTimeMode>(inject(TUI_INPUT_TIME_OPTIONS).mode);
    public readonly value = model(new TuiTime(0, 0));
}
