import {coerceArray} from '@angular/cdk/coercion';
import {
    afterRenderEffect,
    ChangeDetectionStrategy,
    Component,
    computed,
    ElementRef,
    inject,
    input,
    linkedSignal,
    model,
    signal,
    viewChild,
} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {WaIntersectionObservee} from '@ng-web-apis/intersection-observer';
import {WA_IS_MOBILE} from '@ng-web-apis/platform';
import {TUI_RTL_SELECTOR} from '@taiga-ui/cdk/constants';
import {TuiDay, TuiDayRange, TuiMonth} from '@taiga-ui/cdk/date-time';
import {TuiMapperPipe} from '@taiga-ui/cdk/pipes/mapper';
import {type TuiBooleanHandler, type TuiContext} from '@taiga-ui/cdk/types';
import {tuiProvide} from '@taiga-ui/cdk/utils/di';
import {tuiIsHTMLElement} from '@taiga-ui/cdk/utils/dom';
import {tuiClamp} from '@taiga-ui/cdk/utils/math';
import {TuiButton, tuiButtonOptionsProvider} from '@taiga-ui/core/components/button';
import {AbstractTuiCalendar} from '@taiga-ui/core/components/calendar';
import {TuiCarousel, TuiCarouselComponent} from '@taiga-ui/core/components/carousel';
import {TuiLink} from '@taiga-ui/core/components/link';
import {tuiTextfieldOptionsProvider} from '@taiga-ui/core/components/textfield';
import {tuiAsAuxiliary} from '@taiga-ui/core/tokens';
import {TuiDataGrid} from '@taiga-ui/experimental/components/data-grid';
import {TuiMonthComponent} from '@taiga-ui/experimental/components/month';
import {TuiChevron} from '@taiga-ui/kit/directives/chevron';
import {TuiPresent} from '@taiga-ui/kit/directives/present';
import {TuiElasticContainer} from '@taiga-ui/layout/components/elastic-container';
import {TuiSlides} from '@taiga-ui/layout/components/slides';
import {type PolymorpheusContent} from '@taiga-ui/polymorpheus';

import {TuiCalendarHeader} from './calendar-header.component';
import {TuiDatePicker} from './date-picker';

/**
 * @deprecated: work in progress, do not use!
 */
@Component({
    selector: 'tui-calendar[new]',
    imports: [
        FormsModule,
        TuiButton,
        TuiCalendarHeader,
        TuiCarousel,
        TuiChevron,
        TuiDataGrid,
        TuiElasticContainer,
        TuiLink,
        TuiMapperPipe,
        TuiMonthComponent,
        TuiPresent,
        TuiSlides,
        WaIntersectionObservee,
    ],
    templateUrl: './calendar.component.html',
    styleUrl: './calendar.component.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [
        tuiAsAuxiliary(TuiCalendarComponent),
        tuiProvide(AbstractTuiCalendar, TuiCalendarComponent),
        tuiTextfieldOptionsProvider({size: signal('m'), cleaner: signal(false)}),
        tuiButtonOptionsProvider(() => ({
            size: inject(WA_IS_MOBILE) ? 'm' : 'xs',
            appearance: 'flat',
        })),
    ],
    host: {'[style.--t-months]': 'multi() ? months() : 1'},
})
export class TuiCalendarComponent<
    T extends 'multi' | 'range' | 'single',
> extends TuiDatePicker<T> {
    private slot = -1;
    private readonly scroll = viewChild(TuiCarouselComponent, {read: ElementRef});
    private readonly visible = signal<Record<number, number>>({});
    private readonly offset = linkedSignal(
        (
            last = TuiMonth.lengthBetween(this.min(), this.max()),
            months = this.months(),
        ) => (this.month().monthSame(this.max()) ? (last % months) - months + 1 : 0),
    );

    protected readonly multi = computed(() => this.view() === 'day' && this.months() > 1);
    protected readonly size = computed(() => Math.max(...Object.values(this.visible())));
    protected readonly rtl = TUI_RTL_SELECTOR;
    protected readonly carousel = viewChild(TuiCarouselComponent);
    protected readonly content = computed<PolymorpheusContent<TuiContext<TuiMonth>>>(
        () => (c) => this.i18n()[c.$implicit.month],
    );

    protected readonly years = computed((value = this.value()) =>
        value instanceof TuiDayRange
            ? Array.from(
                  {length: value.to.year - value.from.year + 1},
                  (_, index) => value.from.year + index,
              )
            : Array.from(new Set(coerceArray<TuiDay>(value ?? []).map(({year}) => year))),
    );

    protected readonly year = computed(() =>
        Array.from({length: 12}, (_, index) => new TuiMonth(this.month().year, index)),
    );

    protected readonly selectedMonths = computed((value = this.value()) =>
        this.year().filter((month) =>
            value instanceof TuiDayRange
                ? value.monthInRange(month)
                : coerceArray<TuiDay>(value ?? []).some((day) => day.monthSame(month)),
        ),
    );

    protected readonly headers = linkedSignal(() => {
        const [first] = Object.keys(this.visible());
        const start = Number(first ?? this.getStart(this.getIndex(this.month())));

        return this.multi() ? this.getMonths(start, this.months()) : [this.month()];
    });

    protected readonly title = computed(
        (first = this.month().year + (this.carousel()?.index() || 0) * 12 - 6) =>
            this.view() === 'year'
                ? `${first}-${first + 11}`
                : this.month().formattedYear,
    );

    protected readonly yearMin = computed(() =>
        Math.ceil((this.min().year - this.month().year - 5) / 12),
    );

    protected readonly yearMax = computed(() =>
        Math.floor((this.max().year - this.month().year + 6) / 12),
    );

    protected readonly disabledMonth = computed<TuiBooleanHandler<TuiMonth>>(
        () => (month) => month.monthBefore(this.min()) || month.monthAfter(this.max()),
    );

    protected readonly disabledYear = computed(
        () => (year: number) => year < this.min().year || year > this.max().year,
    );

    protected readonly start = computed(() => this.atLimit('min'));
    protected readonly end = computed(() => this.atLimit('max'));
    protected readonly index = computed(() => getMonthIndex(this.month()));
    protected readonly syncScroll = afterRenderEffect(() => {
        const el = this.scroll()?.nativeElement;
        const index = this.getIndex(this.month());

        if (tuiIsHTMLElement(el) && this.multi() && el.scrollLeft % el.clientWidth) {
            el.scrollLeft = index ? Math.sign(el.scrollLeft) * el.clientWidth : 0;
        }
    });

    public readonly months = input<1 | 2 | 3>(1);
    public readonly view = model<'day' | 'month' | 'year'>('day');
    public readonly contentMonth = input<PolymorpheusContent<TuiContext<TuiMonth>>>();
    public readonly contentYear = input<PolymorpheusContent<TuiContext<number>>>();
    public readonly showAdjacent = input(this.options.showAdjacent);

    protected readonly getMonths = (start: number, length: number): readonly TuiMonth[] =>
        Array.from({length}, (_, index) => this.getMonth(start + index));

    protected getItems(initial: number): readonly number[] {
        return Array.from({length: 12}, (_, index) => initial + index);
    }

    protected override updateMonth(day?: TuiDay | null): void {
        const updated = day ?? new TuiDay(this.month().year, this.month().month, 1);
        const limited = updated.dayLimit(this.min(), this.max());

        if (this.months() === 1) {
            super.updateMonth(day);
        } else if (!this.isVisible(limited)) {
            this.month.set(new TuiMonth(limited.year, limited.month));
        }
    }

    protected onSpin(step: number): void {
        if (this.view() === 'month') {
            this.month.update((month) => month.append({year: step}));
        } else if (!this.multi()) {
            this.carousel()?.[step > 0 ? 'next' : 'prev']();
        } else if (this.scroll()) {
            const el: HTMLElement = this.scroll()?.nativeElement;
            const sign = el.matches(this.rtl) ? -1 : 1;
            const left = el.offsetWidth / this.months();

            el.scrollTo({left: el.scrollLeft + left * sign * step, behavior: 'smooth'});
        }
    }

    protected onHeader(month: TuiMonth, slot: number): void {
        this.slot = this.multi() ? slot : this.slot;
        this.month.set(month);
        this.view.set(this.view() === 'day' ? 'month' : 'year');
    }

    protected onMonth(month: TuiMonth): void {
        const last = TuiMonth.lengthBetween(this.min(), this.max()) - this.months() + 1;
        const length = TuiMonth.lengthBetween(this.min(), month) - this.slot;
        const start = tuiClamp(length, Math.min(0, last), Math.max(0, last));
        const offset = start - Math.ceil(start / this.months()) * this.months();

        this.month.set(month);
        this.offset.update((value) => (this.slot < 0 ? value : offset));
        this.slot = -1;
        this.view.set('day');
    }

    protected onYear(year: number): void {
        this.month.update(({month}) => new TuiMonth(year, month));
        this.view.set('month');
    }

    protected onSlide(index: number): void {
        this.headers.set([index === this.index() ? this.month() : this.getMonth(index)]);
    }

    protected onIndex(index: number): void {
        const offset = this.offset();

        this.month.set(this.getMonth(this.getStart(index)));
        this.offset.set(offset);
    }

    protected onIntersection(month: TuiMonth, entry?: IntersectionObserverEntry): void {
        this.visible.update((current) => {
            const index = getMonthIndex(month);
            const {[index]: removed, ...rest} = current;

            return entry?.isIntersecting
                ? {...current, [index]: removed || entry.target.clientHeight}
                : rest;
        });
    }

    protected getStart(index: number): number {
        return getMonthIndex(this.min()) + this.offset() + index * this.months();
    }

    protected getIndex(month: TuiMonth): number {
        const offset = TuiMonth.lengthBetween(this.min(), month) - this.offset();

        return Math.floor(offset / this.months());
    }

    private isVisible(month: TuiMonth): boolean {
        return getMonthIndex(month) in this.visible();
    }

    private atLimit(limit: 'max' | 'min'): boolean {
        if (this.view() === 'month') {
            return this.month().year === this[limit]().year;
        }

        return this.multi()
            ? this.isVisible(this[limit]())
            : this.carousel()?.index() === this.carousel()?.[limit]();
    }
}

function getMonthIndex({year, month}: TuiMonth): number {
    return year * 12 + month;
}
