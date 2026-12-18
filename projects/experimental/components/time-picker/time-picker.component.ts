import {
    ChangeDetectionStrategy,
    Component,
    computed,
    effect,
    type ElementRef,
    inject,
    linkedSignal,
    untracked,
    viewChild,
    viewChildren,
} from '@angular/core';
import {WaIntersectionObserver} from '@ng-web-apis/intersection-observer';
import {TuiTime} from '@taiga-ui/cdk/date-time';
import {tuiAsAuxiliary} from '@taiga-ui/core/tokens';
import {TuiScrollWheel} from '@taiga-ui/experimental/components/scroll-wheel';
import {AbstractTuiTimePicker} from '@taiga-ui/kit/components/input-time';
import {TUI_TIME_FORMAT} from '@taiga-ui/kit/tokens';

const SEGMENT_SIZES: Readonly<Record<string, number>> = {MM: 60, SS: 60, MSS: 1000};

@Component({
    selector: 'tui-time-picker',
    imports: [TuiScrollWheel, WaIntersectionObserver],
    templateUrl: './time-picker.template.html',
    styleUrl: './time-picker.style.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [tuiAsAuxiliary(TuiTimePicker)],
})
export class TuiTimePicker extends AbstractTuiTimePicker {
    private readonly period = viewChild<ElementRef<HTMLElement>>('period');
    private readonly scrolls = viewChildren(TuiScrollWheel);

    protected readonly format = inject(TUI_TIME_FORMAT);
    protected readonly meridiem = computed(() => this.format().dayPeriod.some(Boolean));
    protected readonly wheels = linkedSignal<
        ReadonlyArray<{token: string; value: number}>,
        ReadonlyArray<{token: string; offset: number}>
    >({
        source: ({hours, minutes, seconds, ms} = this.value()) =>
            [
                {token: 'HH', value: this.meridiem() ? hours % 12 || 12 : hours},
                {token: 'MM', value: minutes},
                {token: 'SS', value: seconds},
                {token: 'MSS', value: ms},
            ].filter(({token}) => this.mode().split(/[:. ]/).includes(token)),
        computation: (segments, previous) =>
            segments.map(({token, value}) => {
                const wheels = previous?.value ?? [];
                const position = wheels.findIndex((wheel) => wheel.token === token);
                const current = wheels[position];
                const index = untracked(() => this.scrolls()[position]?.index() ?? 0);
                const offset = value - index - 3;

                return current?.offset === offset ? current : {token, offset};
            }),
    });

    protected readonly sync = effect(() =>
        this.toggle(this.value().hours < 12 ? 'AM' : 'PM', 'instant'),
    );

    protected stringify(index: number, token: string): string {
        const hours = this.meridiem() ? 12 : 24;
        const size = token === 'HH' ? hours : (SEGMENT_SIZES[token] ?? 60);
        const value = ((index % size) + size) % size;

        return String(size === 12 ? value || 12 : value).padStart(token.length, '0');
    }

    protected onIndex(index: number, token: string, pm = this.value().hours > 11): void {
        const {hours, minutes, seconds, ms} = this.value();
        const selected = Number(this.stringify(index, token));
        const wrapped = (selected % 12) + (pm ? 12 : 0);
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

    protected commit(): void {
        const {hours, minutes, seconds, ms} = this.value();

        this.value.set(new TuiTime(hours, minutes, seconds, ms));
    }

    protected toggle(aa: 'AM' | 'PM', behavior: ScrollBehavior = 'auto'): void {
        this.period()?.nativeElement.scrollTo?.({top: aa === 'PM' ? 1000 : 0, behavior});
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
