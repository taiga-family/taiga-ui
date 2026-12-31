import {tuiIsHTMLElement} from '@taiga-ui/cdk/utils/dom';

/**
 * Checks for signs that element can be focused with keyboard. tabIndex above 0 is ignored to
 * only target natural focus order. Not checking the possibility of an element to
 * be focused, for example element can have display: none applied to it or any other
 * circumstances could prevent actual focus.
 */
export function tuiIsFocusable(element: Element): boolean {
    if (
        element.matches(':disabled') ||
        Number.parseInt(element.getAttribute('tabindex') ?? '', 10) < 0
    ) {
        return false;
    }

    if (
        (tuiIsHTMLElement(element) && element.isContentEditable) ||
        element.getAttribute('tabindex') === '0'
    ) {
        return true;
    }

    switch (element.tagName) {
        case 'A':
        case 'LINK':
            return element.hasAttribute('href');
        case 'AUDIO':
        case 'VIDEO':
            return element.hasAttribute('controls');
        case 'BUTTON':
        case 'SELECT':
        case 'TEXTAREA':
            return true;
        case 'INPUT':
            return element.getAttribute('type') !== 'hidden';
        default:
            return false;
    }
}
