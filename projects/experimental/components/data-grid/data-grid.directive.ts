import {Directive} from '@angular/core';
import {TUI_RTL_SELECTOR} from '@taiga-ui/cdk/constants';
import {tuiInjectElement, tuiIsHTMLElement} from '@taiga-ui/cdk/utils/dom';

@Directive({
    selector: '[tuiDataGrid]',
    host: {
        tuiDataGrid: '',
        '(keydown.arrowDown.prevent)': 'onVertical(1)',
        '(keydown.arrowLeft.prevent)': 'onHorizontal(-1)',
        '(keydown.arrowRight.prevent)': 'onHorizontal(1)',
        '(keydown.arrowUp.prevent)': 'onVertical(-1)',
    },
})
export class TuiDataGridDirective {
    private readonly el = tuiInjectElement();

    protected onHorizontal(direction: number): void {
        const step = this.el.matches(TUI_RTL_SELECTOR) ? -direction : direction;
        const items = getItems(this.el);
        const index = items.findIndex((item) => item.matches(':focus'));
        const columns = getColumns(items);
        const column = index % columns;

        for (let i = column + step; i >= 0 && i < columns; i += step) {
            if (focus(items[index - column + i])) {
                return;
            }
        }
    }

    protected onVertical(step: number): void {
        const sibling = step > 0 ? 'nextElementSibling' : 'previousElementSibling';
        let column = 0;

        for (
            let group: Element | null = this.el;
            group?.hasAttribute('tuiDataGrid');
            group = group[sibling]
        ) {
            const items = getItems(group);
            const index = items.findIndex((item) => item.matches(':focus'));
            const columns = getColumns(items);
            let start = step > 0 ? 0 : Math.floor((items.length - 1) / columns) * columns;

            if (group === this.el) {
                column = index % columns;
                start = index - column + step * columns;
            }

            const offset = Math.min(column, columns - 1);

            for (; start >= 0 && start < items.length; start += step * columns) {
                if (focus(items[Math.min(start + offset, items.length - 1)])) {
                    return;
                }
            }
        }
    }
}

function getItems({children}: Element): HTMLElement[] {
    return Array.from(children)
        .filter(tuiIsHTMLElement)
        .filter((item) => item.tabIndex >= 0 || item.hasAttribute('tabindex'));
}

function getColumns(items: readonly HTMLElement[]): number {
    const top = items[0]?.offsetTop;
    const nextRow = items.findIndex((item) => item.offsetTop !== top);

    return nextRow === -1 ? items.length : nextRow;
}

function focus(item?: HTMLElement): boolean {
    item?.focus();

    return !!item?.matches(':focus');
}
