import {
    ChangeDetectionStrategy,
    Component,
    computed,
    input,
    viewChildren,
} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {TuiControl} from '@taiga-ui/cdk/classes';
import {TUI_RTL_SELECTOR} from '@taiga-ui/cdk/constants';
import {tuiFallbackValueProvider} from '@taiga-ui/cdk/tokens';
import {tuiInjectElement} from '@taiga-ui/cdk/utils/dom';
import {tuiClamp, tuiQuantize, tuiRound} from '@taiga-ui/cdk/utils/math';
import {
    TUI_FLOATING_PRECISION,
    type TuiKeySteps,
    tuiKeyStepValueToPercentage,
    tuiPercentageToKeyStepValue,
    TuiSlider,
    TuiSliderComponent,
} from '@taiga-ui/core/components/slider';

import {TuiRangeChange} from './range-change.directive';

@Component({
    selector: 'tui-range',
    imports: [FormsModule, TuiSlider],
    templateUrl: './range.template.html',
    styleUrl: './range.style.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [tuiFallbackValueProvider([0, 0])],
    hostDirectives: [
        {
            directive: TuiRangeChange,
            outputs: ['activeThumbChange'],
        },
    ],
    host: {
        '[attr.aria-disabled]': 'disabled()',
        '[attr.tabindex]': '-1',
        '[class._disabled]': 'disabled()',
        '[style.--t-end.%]': 'end()',
        '[style.--t-start.%]': 'start()',
        '(focusout)': 'onTouched()',
        '(keydown.arrowDown.prevent)': 'changeByStep(-1, $event.target)',
        '(keydown.arrowLeft.prevent)': 'changeByStep(rtl ? 1 : -1, $event.target)',
        '(keydown.arrowRight.prevent)': 'changeByStep(rtl ? -1 : 1, $event.target)',
        '(keydown.arrowUp.prevent)': 'changeByStep(1, $event.target)',
        '(keydown.end.prevent)': 'changeByFraction(1, $event.target)',
        '(keydown.home.prevent)': 'changeByFraction(-1, $event.target)',
        '(keydown.pageDown.prevent)': 'changeByFraction(-0.1, $event.target)',
        '(keydown.pageUp.prevent)': 'changeByFraction(0.1, $event.target)',
    },
})
export class TuiRange extends TuiControl<[number, number]> {
    private readonly el = tuiInjectElement();
    private readonly sliders = viewChildren(TuiSliderComponent);

    protected lastActiveThumb: 'end' | 'start' = 'end';

    /**
     * TODO(v6): check https://github.com/angular/angular/issues/70600 status:
     * Solved? Drop `[number, number] | undefined` workaround and `transform`
     */
    public readonly min = input<number, number | [number, number] | undefined>(0, {
        transform: (min) => (typeof min === 'number' ? min : 0),
    });

    /**
     * TODO(v6): check https://github.com/angular/angular/issues/70600 status:
     * Solved? Drop `[number, number] | undefined` workaround and `transform`
     */
    public readonly max = input<number, number | [number, number] | undefined>(100, {
        transform: (max) => (typeof max === 'number' ? max : 100),
    });

    public readonly step = input(1);
    public readonly segments = input(1);
    public readonly keySteps = input<TuiKeySteps>();
    public readonly focusable = input(true);
    public readonly margin = input(0);
    public readonly limit = input(Infinity);
    public readonly start = computed(() => this.toPercent(this.value()[0]));
    public readonly end = computed(() => 100 - this.toPercent(this.value()[1]));

    public readonly thumbs = computed(
        ([start, end] = this.sliders()) => [start!.el, end!.el] as const,
    );

    protected readonly segmentWidthRatio = computed<number>(() => 1 / this.segments());

    protected readonly fractionStep = computed<number>((step = this.step()) =>
        this.keySteps() ? step / 100 : step / (this.max() - this.min()),
    );

    protected readonly computedKeySteps = computed<TuiKeySteps>(
        () =>
            this.keySteps() || [
                [0, this.min()],
                [100, this.max()],
            ],
    );

    public processValue(value: number, end: boolean): void {
        if (end) {
            this.updateEnd(value);
        } else {
            this.updateStart(value);
        }

        this.lastActiveThumb = end ? 'end' : 'start';
    }

    public takeStep(coefficients: readonly [number, number]): readonly [number, number] {
        return this.value().map((value, i) => {
            const fraction = this.toPercent(value) / 100;
            const newFractionValue = fraction + coefficients[i]! * this.fractionStep();

            return this.toValue(newFractionValue);
        }) as [number, number];
    }

    public toValue(fraction: number): number {
        return tuiPercentageToKeyStepValue(
            tuiClamp(tuiQuantize(fraction, this.fractionStep()), 0, 1) * 100,
            this.computedKeySteps(),
        );
    }

    protected get rtl(): boolean {
        return this.el.matches(TUI_RTL_SELECTOR);
    }

    protected changeByStep(coefficient: number, target: HTMLElement): void {
        const isEndThumb = this.isEndThumb(target);
        const newValue = this.takeStep(isEndThumb ? [0, coefficient] : [coefficient, 0]);

        this.processValue(newValue[isEndThumb ? 1 : 0], isEndThumb);
        this.thumbs()[isEndThumb ? 1 : 0].focus();
    }

    protected changeByFraction(delta: number, target: HTMLElement): void {
        if (!this.interactive()) {
            return;
        }

        const isEndThumb = this.isEndThumb(target);
        const index = isEndThumb ? 1 : 0;
        const value = this.value()[index];
        const distance = Math.max(Math.abs(delta), this.fractionStep());
        const fraction = this.toPercent(value) / 100 + Math.sign(delta) * distance;
        const [min, max] = this.getAllowedFractions(isEndThumb);

        const newValue = this.toValue(
            delta > 0 ? Math.min(fraction, max) : Math.max(fraction, min),
        );

        this.lastActiveThumb = isEndThumb ? 'end' : 'start';

        if ((newValue - value) * delta > 0) {
            this.processValue(newValue, isEndThumb);
        }

        this.thumbs()[index].focus();
    }

    protected toPercent(value: number): number {
        return tuiKeyStepValueToPercentage(value, this.computedKeySteps());
    }

    private isEndThumb(target: HTMLElement): boolean {
        return target === this.el
            ? this.lastActiveThumb === 'end'
            : target === this.thumbs()[1];
    }

    /**
     * The first and the last steps of the thumb which satisfy both margin and limit
     */
    private getAllowedFractions(isEndThumb: boolean): [number, number] {
        const [start, end] = this.value();
        const step = this.fractionStep();

        const [min, max] = isEndThumb
            ? [start + this.margin(), start + this.limit()]
            : [end - this.limit(), end - this.margin()];

        const [first, last] = [min, max].map((value) =>
            tuiRound(
                tuiClamp(this.toPercent(value), 0, 100) / 100 / step,
                TUI_FLOATING_PRECISION,
            ),
        ) as [number, number];

        return [Math.ceil(first) * step, Math.floor(last) * step];
    }

    private updateStart(value: number): void {
        const newValue = Math.min(value, this.value()[1]);
        const distance = this.value()[1] - newValue;

        if (!this.checkDistance(distance)) {
            return;
        }

        this.onChange([newValue, this.value()[1]]);
    }

    private updateEnd(value: number): void {
        const newValue = Math.max(value, this.value()[0]);
        const distance = newValue - this.value()[0];

        if (!this.checkDistance(distance)) {
            return;
        }

        this.onChange([this.value()[0], newValue]);
    }

    private checkDistance(distance: number): boolean {
        const allowed = tuiClamp(distance, this.margin(), this.limit());

        // 0.3 - 0.1 is less than 0.2
        return !tuiRound(allowed - distance, TUI_FLOATING_PRECISION);
    }
}
