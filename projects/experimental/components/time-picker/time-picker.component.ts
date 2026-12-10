import {
    ChangeDetectionStrategy,
    Component,
    computed,
    effect,
    type ElementRef,
    inject,
    input,
    linkedSignal,
    model,
    untracked,
    viewChild,
    viewChildren,
} from '@angular/core';
import {type MaskitoTimeMode} from '@maskito/kit';
import {WaIntersectionObserver} from '@ng-web-apis/intersection-observer';
import {TuiTime} from '@taiga-ui/cdk/date-time';
import {TuiScrollWheel} from '@taiga-ui/experimental/components/scroll-wheel';
import {TUI_INPUT_TIME_OPTIONS} from '@taiga-ui/kit/components/input-time';
import {TuiFade} from '@taiga-ui/kit/directives/fade';
import {TUI_TIME_FORMAT} from '@taiga-ui/kit/tokens';

const SEGMENT_SIZES: Readonly<Record<string, number>> = {MM: 60, SS: 60, MSS: 1000};

@Component({
    selector: 'tui-time-picker',
    imports: [TuiFade, TuiScrollWheel, WaIntersectionObserver],
    templateUrl: './time-picker.template.html',
    styleUrl: './time-picker.style.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TuiTimePicker {
    private readonly period = viewChild<ElementRef<HTMLElement>>('period');
    private readonly scrolls = viewChildren(TuiScrollWheel);
    private readonly segments = computed(({hours, minutes, seconds, ms} = this.value()) =>
        [
            {token: 'HH', value: this.meridiem() ? hours % 12 || 12 : hours},
            {token: 'MM', value: minutes},
            {token: 'SS', value: seconds},
            {token: 'MSS', value: ms},
        ].filter(({token}) => this.mode().split(/[:. ]/).includes(token)),
    );

    public readonly mode = input<MaskitoTimeMode>(inject(TUI_INPUT_TIME_OPTIONS).mode);
    public readonly value = model(new TuiTime(0, 0));

    protected readonly format = inject(TUI_TIME_FORMAT);
    protected readonly meridiem = computed(() => this.format().dayPeriod.some(Boolean));
    protected readonly wheels = linkedSignal<
        ReturnType<typeof this.segments>,
        ReadonlyArray<{token: string; value: number; offset: number}>
    >({
        source: this.segments,
        computation: (segments, previous) =>
            segments.map((segment) => {
                const value = previous?.value || [];
                const position = value.findIndex(({token}) => token === segment.token);
                const current = previous?.value[position];
                const index = untracked(() => this.scrolls()[position]?.index() ?? 0);

                return current?.value === segment.value
                    ? current
                    : {...segment, offset: segment.value - index - 3};
            }),
    });

    protected readonly sync = effect(() =>
        this.toggle(this.value().hours < 12 ? 'AM' : 'PM'),
    );

    protected stringify(index: number, token: string): string {
        const hours = this.meridiem() ? 12 : 24;
        const size = token === 'HH' ? hours : (SEGMENT_SIZES[token] ?? 60);
        const value = ((index % size) + size) % size;

        return String(size === 12 ? value || 12 : value).padStart(token.length, '0');
    }

    protected onIndex(index: number, token: string): void {
        const {hours, minutes, seconds, ms} = this.value();
        const selected = Number(this.stringify(index, token));
        const wrapped = (selected % 12) + (hours < 12 ? 0 : 12);
        const selectedHour = this.meridiem() ? wrapped : selected;
        const value = new TuiTime(
            token === 'HH' ? selectedHour : hours,
            token === 'MM' ? selected : minutes,
            token === 'SS' ? selected : seconds,
            token === 'MSS' ? selected : ms,
        );

        if (value.valueOf() !== this.value().valueOf()) {
            this.value.set(value);
        }
    }

    protected onMeridiem(intersectionRatio: number): void {
        const {hours, minutes, seconds, ms} = this.value();
        const hour = (hours % 12) + (intersectionRatio < 0.5 ? 12 : 0);

        if (hour !== hours) {
            this.value.set(new TuiTime(hour, minutes, seconds, ms));
        }
    }

    protected toggle(meridiem: 'AM' | 'PM'): void {
        this.period()?.nativeElement.scrollTo?.({top: meridiem === 'PM' ? 1000 : 0});
    }

    protected snapTo(item: HTMLElement | null): void {
        if (
            item?.offsetParent &&
            (item.offsetTop - Math.round(item.offsetParent.scrollTop)) % item.offsetHeight
        ) {
            this.scrollTo(item);
        }
    }

    protected scrollTo(item: HTMLElement): void {
        item.offsetParent?.scrollTo({top: item.offsetTop - item.offsetHeight * 3});
    }
}
