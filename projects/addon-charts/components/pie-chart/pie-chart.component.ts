import {
    afterNextRender,
    ChangeDetectionStrategy,
    Component,
    computed,
    inject,
    INJECTOR,
    input,
    model,
    type OnChanges,
    signal,
    viewChild,
} from '@angular/core';
import {TuiChartHint} from '@taiga-ui/addon-charts/components/chart-hint';
import {type TuiContext} from '@taiga-ui/cdk/types';
import {tuiSum} from '@taiga-ui/cdk/utils/math';
import {tuiGenerateId} from '@taiga-ui/cdk/utils/miscellaneous';
import {
    TuiHint,
    TuiHintDirective,
    tuiHintOptionsProvider,
    TuiHintPointer,
} from '@taiga-ui/core/portals/hint';
import {type TuiSizeXL, type TuiSizeXS} from '@taiga-ui/core/types';
import {type PolymorpheusContent} from '@taiga-ui/polymorpheus';

import {TuiPieChartDirective} from './pie-chart.directive';

const RADII = {
    xs: '50',
    s: '50',
    m: '77.8',
    l: '81.9',
    xl: '81.3',
};

const TRANSFORM = {
    xs: 1.15,
    s: 1.25,
    m: 1.11,
    l: 1.09,
    xl: 1.08,
};

@Component({
    selector: 'tui-pie-chart',
    imports: [TuiHint, TuiPieChartDirective],
    templateUrl: './pie-chart.template.html',
    styleUrl: './pie-chart.style.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
    viewProviders: [
        tuiHintOptionsProvider({
            showDelay: 0,
            hideDelay: 0,
        }),
    ],
    host: {
        '[attr.data-size]': 'size()',
        '[class._empty]': '!getSum()',
    },
})
export class TuiPieChart implements OnChanges {
    private readonly autoId = tuiGenerateId();
    private readonly injector = inject(INJECTOR);
    private readonly pointerHint = viewChild(TuiHintPointer, {read: TuiHintDirective});
    private hoveredItemIndex = -1;

    protected readonly hintOptions = inject(TuiChartHint, {optional: true});
    protected readonly getSum = computed(() => tuiSum(...this.value()));
    protected readonly focusedItemIndex = signal(-1);

    protected readonly segments = computed<ReadonlyArray<[number, number]>>(() =>
        this.value()
            .map((initial, i, array) =>
                array.reduce(
                    (sum, current, j) => (j < i ? this.getDeg(current) + sum : sum),
                    this.getDeg(initial),
                ),
            )
            .map((angle, index, array) => [
                array[index - 1] || 0,
                Math.min(angle, 359.9999),
            ]),
    );

    public readonly value = input<readonly number[]>([]);
    public readonly size = input<TuiSizeXL | TuiSizeXS>('m');
    public readonly masked = input(false);
    public readonly activeItemIndex = model(Number.NaN);

    public ngOnChanges(): void {
        const count = this.getSum() ? this.value().length : 0;

        if (this.hoveredItemIndex >= count) {
            this.onHover(-1);
        }

        if (this.focusedItemIndex() >= count) {
            this.onFocus(-1);
        }
    }

    protected get hintContent(): PolymorpheusContent<TuiContext<number>> {
        return this.hintOptions?.content() || '';
    }

    protected get hintAppearance(): string {
        return this.hintOptions?.appearance() || 'floating';
    }

    protected get maskId(): string {
        return `tui-ring-chart-${this.autoId}`;
    }

    protected get mask(): string | null {
        return this.masked() ? `url(#${this.maskId})` : null;
    }

    protected get radius(): string {
        return RADII[this.size()];
    }

    protected getTransform(index: number): string | null {
        const transform = this.masked()
            ? `scale(${TRANSFORM[this.size()]})`
            : `scale(${TRANSFORM.xs})`;

        return index === this.activeItemIndex() ? transform : null;
    }

    protected onFocus(index: number): void {
        this.focusedItemIndex.set(index);
        this.activeItemIndex.set(index < 0 ? this.hoveredItemIndex : index);

        if (index < 0 && this.hoveredItemIndex >= 0) {
            // Restore the pointer hint after its content binding is restored.
            afterNextRender(
                () => {
                    if (this.focusedItemIndex() < 0 && this.hoveredItemIndex >= 0) {
                        this.pointerHint()?.toggle(true);
                    }
                },
                {injector: this.injector},
            );
        }
    }

    protected onHover(index: number): void {
        this.hoveredItemIndex = index;

        if (this.focusedItemIndex() < 0) {
            this.activeItemIndex.set(index);
        }
    }

    private getDeg(value: number): number {
        return 360 * (value / this.getSum()) || 0;
    }
}
