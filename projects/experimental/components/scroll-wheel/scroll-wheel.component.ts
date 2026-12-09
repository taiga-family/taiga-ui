import {
    afterNextRender,
    type AfterViewInit,
    ChangeDetectionStrategy,
    Component,
    contentChild,
    input,
    model,
    TemplateRef,
    viewChild,
    ViewContainerRef,
} from '@angular/core';
import {
    WaIntersectionObserverDirective,
    WaIntersectionRoot,
} from '@ng-web-apis/intersection-observer';
import {tuiInjectElement} from '@taiga-ui/cdk/utils/dom';
import {TuiScrollRef} from '@taiga-ui/core/components/scrollbar';

import {TuiScrollWheelItem} from './scroll-wheel-item.component';

const OFFSET = 5_000_000;

/**
 * @deprecated: work in progress, do not use!
 */
@Component({
    selector: 'tui-scroll-wheel',
    template: '<ng-content /><ng-container #vcr />',
    styleUrl: './scroll-wheel.style.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
    hostDirectives: [
        TuiScrollRef,
        WaIntersectionRoot,
        {directive: WaIntersectionObserverDirective, inputs: ['waIntersectionThreshold']},
    ],
    host: {
        waIntersectionThreshold: '0.1',
        '(scrollend)': 'sync()',
    },
})
export class TuiScrollWheel implements AfterViewInit {
    private pending = false;

    protected readonly el = tuiInjectElement();
    protected readonly vcr = viewChild.required('vcr', {read: ViewContainerRef});
    protected readonly wrapper = viewChild.required(TemplateRef);
    protected readonly template = contentChild.required(TemplateRef);
    protected readonly visible = new Set<number>();
    protected offset = OFFSET;

    public readonly buffer = input(10);
    public readonly index = model(0);

    constructor() {
        afterNextRender(() => this.el.scrollTo({top: OFFSET, behavior: 'instant'}));
    }

    public ngAfterViewInit(): void {
        for (let i = 0; i < this.buffer() * 2 + 1; i++) {
            this.createItem(this.index() - this.buffer() + i);
        }
    }

    public onIntersection(isIntersecting: boolean, index: number): void {
        if (this.el.clientHeight) {
            this.visible[isIntersecting ? 'add' : 'delete'](index);

            if (!this.pending) {
                this.pending = true;
                this.handle();
            }
        }
    }

    public update(offset: number): void {
        this.offset = this.offset + offset;
        this.el.style.setProperty('--t-offset', `${this.offset || 0}px`);
    }

    protected sync(): void {
        const {scrollTop} = this.el;
        const offset = OFFSET - this.offset;
        const top = Math.max(scrollTop + offset, OFFSET);

        this.update(offset);

        if (top !== scrollTop) {
            this.el.scrollTo({top, behavior: 'instant'});
        }
    }

    private refreshItems(delta: number): void {
        if (delta < 0) {
            for (let i = 1; i <= -delta; i++) {
                this.vcr().remove();
                this.createItem(this.index() - this.buffer() - i, 0);
            }
        } else if (delta > 0) {
            for (let i = 1; i <= delta; i++) {
                this.vcr().remove(0);
                this.createItem(this.index() + this.buffer() + i);
            }
        }
    }

    private createItem(context: number, index?: number): void {
        const ref = this.vcr().createComponent(TuiScrollWheelItem, {index});
        const align = context === this.index() ? 'start' : '';

        ref.setInput('index', context);
        ref.setInput('template', this.template());
        ref.location.nativeElement.style.setProperty('scroll-snap-align', align);
    }

    private handle(): void {
        queueMicrotask(() => {
            this.pending = false;

            if (!this.el.clientHeight) {
                return;
            }

            const previous = this.index();
            const current = this.visible.size ? Math.min(...this.visible) : previous;

            this.refreshItems(current - previous);
            this.index.set(current);

            if (!this.visible.size && this.el.scrollTop < this.offset) {
                this.sync();
            }
        });
    }
}
