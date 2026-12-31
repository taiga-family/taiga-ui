import {
    type ComponentRef,
    Directive,
    type EmbeddedViewRef,
    inject,
    INJECTOR,
    input,
    type OnChanges,
    type OnDestroy,
    signal,
    TemplateRef,
} from '@angular/core';
import {outputFromObservable, toObservable} from '@angular/core/rxjs-interop';
import {tuiInjectElement} from '@taiga-ui/cdk/utils/dom';
import {
    tuiAsVehicle,
    type TuiRectAccessor,
    type TuiVehicle,
} from '@taiga-ui/core/classes';
import {TuiPopupService} from '@taiga-ui/core/portals/popup';
import {PolymorpheusComponent, type PolymorpheusContent} from '@taiga-ui/polymorpheus';
import {map, skip} from 'rxjs';

import {TUI_HINT_COMPONENT} from './hint.providers';
import {TuiHintAnchor} from './hint-anchor.directive';
import {TuiHintDriver} from './hint-driver.directive';
import {TuiHintHover} from './hint-hover.directive';
import {TUI_HINT_OPTIONS} from './hint-options.directive';
import {TuiHintPosition} from './hint-position.directive';

@Directive({
    selector: '[tuiHint]:not(ng-container):not(ng-template)',
    providers: [
        tuiAsVehicle(TuiHintDirective),
        {
            provide: PolymorpheusComponent,
            deps: [TUI_HINT_COMPONENT, INJECTOR],
            useClass: PolymorpheusComponent,
        },
    ],
    hostDirectives: [
        TuiHintAnchor,
        TuiHintDriver,
        {
            directive: TuiHintHover,
            inputs: ['tuiHintHideDelay', 'tuiHintShowDelay'],
        },
        {
            directive: TuiHintPosition,
            inputs: ['tuiHintDirection', 'tuiHintCentered', 'tuiHintOffset'],
            outputs: ['tuiHintDirectionChange'],
        },
    ],
})
export class TuiHintDirective<C>
    implements OnDestroy, OnChanges, TuiRectAccessor, TuiVehicle
{
    private readonly service = inject(TuiPopupService);
    private readonly hover = inject(TuiHintHover);
    private readonly ref = signal<
        ComponentRef<unknown> | EmbeddedViewRef<unknown> | null
    >(null);

    public readonly content = input<PolymorpheusContent<C>>(null, {alias: 'tuiHint'});
    public readonly context = input<C>(undefined, {alias: 'tuiHintContext'});
    public readonly appearance = input(inject(TUI_HINT_OPTIONS).appearance, {
        alias: 'tuiHintAppearance',
    });

    public readonly visible = outputFromObservable(
        toObservable(this.ref).pipe(map(Boolean), skip(1)),
        {alias: 'tuiHintVisible'},
    );

    public component: PolymorpheusComponent<unknown> | null = inject(
        PolymorpheusComponent<unknown>,
    );

    public readonly el = tuiInjectElement();
    public readonly type = 'hint';

    public ngOnChanges(): void {
        if (!this.content()) {
            this.toggle(false);
        }
    }

    public ngOnDestroy(): void {
        this.toggle(false);
    }

    public getClientRect(): DOMRect {
        return this.el.getBoundingClientRect();
    }

    public toggle(show: boolean): void {
        const content = this.content();

        if (!show) {
            this.ref()?.destroy();
            this.ref.set(null);

            return;
        }

        if (!content || this.ref()) {
            return;
        }

        if (this.component) {
            const ref = this.service.add(this.component);
            const tooltip: HTMLElement = ref.location.nativeElement;

            // Use the actual portal host, including custom hint components without TuiHintAnchored.
            this.hover.tooltip = tooltip;
            ref.onDestroy(() => {
                if (this.hover.tooltip === tooltip) {
                    this.hover.tooltip = null;
                }
            });
            this.ref.set(ref);
        } else if (content instanceof TemplateRef) {
            this.ref.set(this.service.add(content));
        }
    }
}
