import {Directive, effect, input, signal} from '@angular/core';
import {EMPTY_CLIENT_RECT} from '@taiga-ui/cdk/constants';
import {
    tuiContainsOrAfter,
    tuiInjectElement,
    tuiIsHTMLElement,
} from '@taiga-ui/cdk/utils/dom';
import {tuiGetFocused} from '@taiga-ui/cdk/utils/focus';

@Directive({
    selector: '[tuiEmojiPicker]',
    host: {
        '(keydown.arrowDown.prevent)': 'onMove(0, 1)',
        '(keydown.arrowLeft.prevent)': 'onMove(-1, 0)',
        '(keydown.arrowRight.prevent)': 'onMove(1, 0)',
        '(keydown.arrowUp.prevent)': 'onMove(0, -1)',
        '(resize)': 'rect.set($event[0].contentRect)',
    },
})
export class TuiEmojiPickerDirective {
    private readonly el = tuiInjectElement();
    private columns = 1;

    protected readonly rect = signal(EMPTY_CLIENT_RECT);
    protected readonly sync = effect(() => {
        const {width, height} = this.rect();

        this.columns = Math.max(1, Math.floor(width / (height || 1)));
        this.el.parentElement?.style.setProperty(
            '--t-height',
            `${2 * Math.ceil(this.tuiEmojiPicker() / this.columns)}rem`,
        );
    });

    public readonly tuiEmojiPicker = input(0);

    protected onMove(horizontal: number, vertical: number): void {
        const {children, ownerDocument} = this.el;
        const focused = tuiGetFocused(ownerDocument);
        const index = Array.from(children).findIndex((child) => child === focused);
        const column = (index % this.columns) + horizontal;
        const row = Math.floor(index / this.columns) + vertical;
        const start = row * this.columns;
        const target = start + column;
        const next = children.item(
            vertical > 0 && start < children.length
                ? Math.min(target, children.length - 1)
                : target,
        );

        if (column >= 0 && column < this.columns && tuiIsHTMLElement(next)) {
            next.focus();
        } else if (vertical && (start < 0 || start >= children.length)) {
            this.focusAdjacentGroup(
                column,
                vertical > 0
                    ? this.el.parentElement?.nextElementSibling?.lastElementChild
                    : this.el.parentElement?.previousElementSibling?.lastElementChild,
            );
        }
    }

    private focusAdjacentGroup(column: number, group?: Element | null): void {
        const buttons = group?.querySelectorAll('button');
        const last = (buttons?.length ?? 0) - 1;
        const next = !!group && tuiContainsOrAfter(this.el, group);
        const start = next ? 0 : Math.floor(last / this.columns) * this.columns;
        const button = buttons?.item(Math.min(start + column, last));

        if (tuiIsHTMLElement(button)) {
            button.focus();
        }
    }
}
