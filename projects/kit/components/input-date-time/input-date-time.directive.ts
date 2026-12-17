import {computed, Directive, effect, inject, input, untracked} from '@angular/core';
import {MaskitoDirective} from '@maskito/angular';
import {type MaskitoOptions} from '@maskito/core';
import {
    maskitoDateTime,
    type MaskitoDateTimeParams,
    maskitoParseTime,
    maskitoSelectionChangeHandler,
    maskitoStringifyTime,
    type MaskitoTimeMode,
} from '@maskito/kit';
import {tuiAsControl, tuiValueTransformerFrom} from '@taiga-ui/cdk/classes';
import {
    DATE_FILLER_LENGTH,
    MILLISECONDS_IN_DAY,
    TUI_FIRST_DAY,
    TUI_LAST_DAY,
    TuiDay,
    TuiTime,
} from '@taiga-ui/cdk/date-time';
import {tuiDirectiveBinding} from '@taiga-ui/cdk/utils/di';
import {tuiClamp, tuiSum} from '@taiga-ui/cdk/utils/math';
import {tuiSetSignal} from '@taiga-ui/cdk/utils/miscellaneous';
import {type TuiCalendar} from '@taiga-ui/core/components/calendar';
import {tuiAsOptionContent} from '@taiga-ui/core/components/data-list';
import {TuiWithInput} from '@taiga-ui/core/components/input';
import {
    tuiAsTextfieldAccessor,
    tuiSyncAuxiliary,
    type TuiTextfieldAccessor,
} from '@taiga-ui/core/components/textfield';
import {
    TuiItemsHandlersDirective,
    TuiItemsHandlersValidator,
} from '@taiga-ui/core/directives/items-handlers';
import {TuiDropdownAuto} from '@taiga-ui/core/portals/dropdown';
import {TuiInputDateBase, tuiWithDateFiller} from '@taiga-ui/kit/components/input-date';
import {
    AbstractTuiTimePicker,
    tuiInjectTimeFiller,
} from '@taiga-ui/kit/components/input-time';
import {TuiSelectOption} from '@taiga-ui/kit/components/select';
import {TUI_TIME_FORMAT} from '@taiga-ui/kit/tokens';
import {tuiMaskito} from '@taiga-ui/kit/utils';
import {noop} from 'rxjs';

import {TUI_INPUT_DATE_TIME_OPTIONS} from './input-date-time.options';

const MIN_TIME = new TuiTime(0, 0);
const MAX_TIME = TuiTime.fromAbsoluteMilliseconds(MILLISECONDS_IN_DAY - 1);

@Directive({
    selector: 'input[tuiInputDateTime]',
    providers: [
        tuiAsOptionContent(TuiSelectOption),
        tuiAsControl(TuiInputDateTimeDirective),
        tuiAsTextfieldAccessor(TuiInputDateTimeDirective),
        tuiValueTransformerFrom(TUI_INPUT_DATE_TIME_OPTIONS),
    ],
    hostDirectives: [
        MaskitoDirective,
        TuiDropdownAuto,
        TuiItemsHandlersValidator,
        TuiWithInput,
    ],
    host: {'(blur)': 'onBlur($event.target.value)'},
})
export class TuiInputDateTimeDirective
    extends TuiInputDateBase<readonly [TuiDay, TuiTime | null]>
    implements TuiTextfieldAccessor<readonly [TuiDay, TuiTime | null]>
{
    private readonly timeFormat = inject(TUI_TIME_FORMAT);
    private readonly timeFiller = tuiInjectTimeFiller(computed(() => this.timeMode()));

    protected override readonly options = inject(TUI_INPUT_DATE_TIME_OPTIONS);
    protected override readonly filler = tuiWithDateFiller(
        (date) => `${date}${this.options.dateTimeSeparator}${this.timeFiller()}`,
    );

    protected override readonly valueEffect = effect(noop);
    protected readonly timePicker = tuiSyncAuxiliary(
        AbstractTuiTimePicker,
        (picker, listen) => {
            const time = this.value()?.[1];

            tuiSetSignal(picker.mode, this.timeMode());
            listen(picker.value, (value) => this.setTime(value));

            if (time && time.valueOf() !== picker.value().valueOf()) {
                picker.value.set(time);
            }
        },
    );

    protected override readonly identity = tuiDirectiveBinding(
        TuiItemsHandlersDirective,
        'identityMatcher',
        (a, b) => tuiSum(...a.map(Number)) === tuiSum(...b.map(Number)),
        {},
    );

    protected readonly disabledItemHandler = tuiDirectiveBinding(
        TuiItemsHandlersValidator,
        'disabledItemHandler',
        computed(
            () => (value: readonly [TuiDay, TuiTime | null] | null) =>
                Boolean(value && this.handlers.disabledItemHandler()(value)),
        ),
    );

    protected readonly mask = tuiMaskito(
        computed(() =>
            this.computeMask({
                dateMode: this.format().mode,
                timeMode: this.timeMode(),
                min: this.toNativeDate([this.min(), this.minTime()]),
                max: this.toNativeDate([this.max(), this.maxTime()]),
                dateSeparator: this.format().separator,
                dateTimeSeparator: this.options.dateTimeSeparator,
                timeStep: 0,
                dayPeriod: this.timeFormat().dayPeriod,
                locale: '', // TODO: add to public API
                timeSeparators: this.timeFormat().separators,
            }),
        ),
    );

    public override readonly min = computed<TuiDay>((min = this.minInput()) =>
        Array.isArray(min) ? min[0] : (min ?? this.options.min ?? TUI_FIRST_DAY),
    );

    public override readonly max = computed<TuiDay>((max = this.maxInput()) =>
        Array.isArray(max) ? max[0] : (max ?? this.options.max ?? TUI_LAST_DAY),
    );

    public readonly minTime = computed(
        (min = this.minInput()) => (Array.isArray(min) ? min[1] : null) ?? MIN_TIME,
    );

    public readonly maxTime = computed(
        (max = this.maxInput()) => (Array.isArray(max) ? max[1] : null) ?? MAX_TIME,
    );

    public readonly timeMode = input(this.options.timeMode);

    public readonly minInput = input<
        TuiDay | readonly [TuiDay, TuiTime | null] | null | undefined
    >(this.options.min, {alias: 'min'});

    public readonly maxInput = input<
        TuiDay | readonly [TuiDay, TuiTime | null] | null | undefined
    >(this.options.max, {alias: 'max'});

    public setValue(value: readonly [TuiDay, TuiTime | null] | null): void {
        this.onChange(value);
        this.input.value.set(this.stringify(value));
    }

    public override setDate(newDate: TuiDay): void {
        const [date, time] = this.clampTime([newDate, this.value()?.[1] ?? null]);

        this.setValue([date, time]);
        this.open.update((open) => open && !!this.timePicker());
        setTimeout((index = DATE_FILLER_LENGTH + this.options.dateTimeSeparator.length) =>
            this.el.setSelectionRange(index, index),
        );
    }

    public override writeValue(value: [TuiDay, TuiTime | null] | null): void {
        const reset = this.control.pristine && this.control.untouched && !value;
        const changed = untracked(() => value !== this.value());

        if (changed || reset) {
            super.writeValue(value);
            untracked(() => this.input.value.set(this.stringify(this.value())));
        }
    }

    protected override processCalendar(calendar: TuiCalendar): void {
        super.processCalendar(calendar);
        tuiSetSignal(calendar.disabledItemHandler, (day: TuiDay) =>
            this.handlers.disabledItemHandler()([day, null]),
        );
    }

    protected override onValueChange(value: string): void {
        this.control?.control?.updateValueAndValidity({emitEvent: false});

        const [date = '', time = ''] = value.split(this.options.dateTimeSeparator);
        const [prevDate, prevTime = null] = this.value() ?? [];
        const parsedTime = this.isTimeComplete(time) ? this.parseTime(time) : null;
        const parsedDate =
            date.length >= DATE_FILLER_LENGTH
                ? TuiDay.normalizeParse(date, this.format().mode)
                : null;

        if (!parsedDate || (time && !parsedTime)) {
            return this.onChange(null);
        } else if (
            !prevDate?.daySame(parsedDate) ||
            parsedTime?.toAbsoluteMilliseconds() !== prevTime?.toAbsoluteMilliseconds()
        ) {
            this.onChange([parsedDate, parsedTime]);
        }
    }

    protected override stringify(
        value: readonly [TuiDay, TuiTime | null] | null,
    ): string {
        const [d, t] = value ?? [];
        const date = d?.toString(this.format().mode, this.format().separator) ?? '';
        const options = {...this.timeFormat(), mode: this.timeMode()};
        const time = t && maskitoStringifyTime(t.toAbsoluteMilliseconds(), options);

        return time ? `${date}${this.options.dateTimeSeparator}${time}` : date;
    }

    protected onBlur(value: string): void {
        const [date = '', timeValue = ''] = value.split(this.options.dateTimeSeparator);

        if (!timeValue || this.value()) {
            return;
        }

        const time = this.parseTime(timeValue);
        const newValue = [TuiDay.normalizeParse(date, this.format().mode), time] as const;

        this.control?.control?.updateValueAndValidity({emitEvent: false});
        this.onChange(newValue);
        this.input.value.set(this.stringify(newValue));
    }

    private setTime(time: TuiTime): void {
        const [date = ''] = this.input.value().split(this.options.dateTimeSeparator);

        if (date.length !== DATE_FILLER_LENGTH) {
            return;
        }

        const day = this.value()?.[0] ?? TuiDay.normalizeParse(date, this.format().mode);
        const next = this.clampTime([day, time]);

        if (next[1]?.valueOf() !== this.value()?.[1]?.valueOf()) {
            this.setValue(next);
        }
    }

    private clampTime([date, time]: [TuiDay, TuiTime | null]): [TuiDay, TuiTime | null] {
        const min = date.daySame(this.min())
            ? this.minTime().toAbsoluteMilliseconds()
            : -Infinity;

        const max = date.daySame(this.max())
            ? this.maxTime().toAbsoluteMilliseconds()
            : Infinity;

        return [
            date,
            time &&
                TuiTime.fromAbsoluteMilliseconds(
                    tuiClamp(time.toAbsoluteMilliseconds(), min, max),
                ),
        ];
    }

    private computeMask(params: Required<MaskitoDateTimeParams>): MaskitoOptions {
        const options = maskitoDateTime(params);
        const {timeMode, dateMode, dateTimeSeparator, dayPeriod, timeSeparators} = params;
        const timeLength = maskitoStringifyTime(0, {
            // TODO(v6): delete `replace()`
            mode: timeMode.replace(' AA', '') as MaskitoTimeMode,
            separators: timeSeparators,
        }).length;

        const inputModeSwitchPlugin = maskitoSelectionChangeHandler((element) => {
            element.inputMode =
                element.selectionStart! >=
                dateMode!.length + dateTimeSeparator.length + timeLength
                    ? 'text'
                    : 'numeric';
        });

        return {
            ...options,
            plugins: options.plugins.concat(
                timeMode.includes('AA') || dayPeriod.some(Boolean)
                    ? inputModeSwitchPlugin
                    : [],
            ),
        };
    }

    private toNativeDate([{year, month, day}, {hours, minutes, seconds, ms}]: readonly [
        TuiDay,
        TuiTime,
    ]): Date {
        return new Date(year, month, day, hours, minutes, seconds, ms);
    }

    private isTimeComplete(time: string): boolean {
        return (
            time.length ===
            maskitoStringifyTime(0, {...this.timeFormat(), mode: this.timeMode()}).length
        );
    }

    private parseTime(time: string): TuiTime {
        return TuiTime.fromAbsoluteMilliseconds(
            maskitoParseTime(time, {...this.timeFormat(), mode: this.timeMode()}),
        );
    }
}
