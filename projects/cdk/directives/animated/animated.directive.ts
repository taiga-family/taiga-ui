import {isPlatformBrowser} from '@angular/common';
import {
    afterNextRender,
    type DestroyRef,
    Directive,
    inject,
    PLATFORM_ID,
    type Renderer2,
    ViewContainerRef,
} from '@angular/core';
import {TUI_VERSION} from '@taiga-ui/cdk/constants';
import {tuiInjectElement, tuiIsElement} from '@taiga-ui/cdk/utils/dom';

export const TUI_ENTER = 'tui-enter';
export const TUI_LEAVE = 'tui-leave';
export const TUI_ANIMATED = 'tui-animated';

const TUI_LEAVE_KEY = `${TUI_LEAVE}_${TUI_VERSION.split('.')[0]}`;

interface AnimationOwner {
    remove(): void;
    unregister(): void;
}

@Directive({
    selector: '[tuiAnimated]',
    host: {
        class: `${TUI_ENTER} ${TUI_ANIMATED}`,
        '(animationcancel.self)': 'remove()',
        '(animationend.self)': 'remove()',
    },
})
export class TuiAnimated {
    // @ts-ignore https://github.com/angular/angular/blob/main/packages/core/src/render3/interfaces/view.ts#L56
    private readonly renderer = inject(ViewContainerRef)._hostLView?.[11];
    private readonly el = tuiInjectElement();
    // delegate is used in Angular Animations renderer
    private readonly owners =
        this.renderer && isPlatformBrowser(inject(PLATFORM_ID))
            ? wrap(this.renderer.delegate || this.renderer)
            : null;

    constructor() {
        afterNextRender(() => this.remove());
    }

    /** @internal */
    public bindTo(owner: DestroyRef): void {
        const {el, owners} = this;

        if (!owners || owners.has(el)) {
            return;
        }

        // Register while the owner is alive: the leave animation can start during ngOnDestroy.
        const binding: AnimationOwner = {
            remove: () => el.remove(),
            unregister: owner.onDestroy(() => {
                owners.delete(el);
                binding.remove();
            }),
        };

        owners.set(el, binding);
    }

    protected remove(): void {
        if (this.el.isConnected && !getAnimations(this.el).length) {
            this.el.classList.remove(TUI_ENTER);
        }
    }
}

function wrap(renderer: Renderer2): WeakMap<Element, AnimationOwner> | null {
    const existing = renderer.data[TUI_LEAVE_KEY];

    if (existing) {
        return existing instanceof WeakMap ? existing : null;
    }

    const {removeChild} = renderer;
    const owners = new WeakMap<Element, AnimationOwner>();

    renderer.data[TUI_LEAVE_KEY] = owners;

    renderer.removeChild = (parent: Node, el: Node, host?: boolean): void => {
        if (!tuiIsElement(el) || !el.classList.contains(TUI_ANIMATED)) {
            removeChild.call(renderer, parent, el, host);

            return;
        }

        el.classList.remove(TUI_ENTER);

        const {length} = getAnimations(el);

        el.classList.add(TUI_LEAVE);

        const animations = getAnimations(el);
        const animation =
            animations.length > length ? animations[animations.length - 1] : undefined;

        const owner = owners.get(el);

        owners.delete(el);

        const finish = (): void => {
            owner?.unregister();

            if (owner && animation?.onfinish === finish) {
                animation.onfinish = null;
            }

            if (owner && animation?.oncancel === finish) {
                animation.oncancel = null;
            }

            if (!parent || parent.contains(el)) {
                removeChild.call(renderer, parent, el, host);
            }
        };

        if (animation) {
            animation.onfinish = finish;
            animation.oncancel = finish;

            if (owner) {
                owner.remove = finish;
            }
        } else {
            finish();
        }
    };

    return owners;
}

function getAnimations(el: Element): Animation[] {
    return el.getAnimations?.().filter((animation) => 'animationName' in animation) || [];
}
