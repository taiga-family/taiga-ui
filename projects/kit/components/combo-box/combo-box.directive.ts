import {
    computed,
    Directive,
    effect,
    inject,
    input,
    isSignal,
    untracked,
} from '@angular/core';
import {tuiAsControl, TuiControl} from '@taiga-ui/cdk/classes';
import {TUI_STRICT_MATCHER} from '@taiga-ui/cdk/constants';
import {type TuiStringMatcher} from '@taiga-ui/cdk/types';
import {tuiInjectElement} from '@taiga-ui/cdk/utils/dom';
import {tuiIsPresent} from '@taiga-ui/cdk/utils/miscellaneous';
import {
    tuiAsOptionContent,
    type TuiDataListAccessor,
} from '@taiga-ui/core/components/data-list';
import {TuiInputDirective, TuiWithInput} from '@taiga-ui/core/components/input';
import {
    tuiAsTextfieldAccessor,
    tuiInjectAuxiliary,
    type TuiTextfieldAccessor,
    TuiTextfieldComponent,
} from '@taiga-ui/core/components/textfield';
import {
    TUI_ITEMS_HANDLERS,
    type TuiItemsHandlers,
} from '@taiga-ui/core/directives/items-handlers';
import {
    TuiDropdownDirective,
    tuiDropdownEnabled,
    TuiDropdownOpen,
} from '@taiga-ui/core/portals/dropdown';
import {TuiSelectOption} from '@taiga-ui/kit/components/select';

@Directive({
    selector: 'input[tuiComboBox]',
    providers: [
        tuiAsOptionContent(TuiSelectOption),
        tuiAsTextfieldAccessor(TuiComboBoxDirective),
        tuiAsControl(TuiComboBoxDirective),
    ],
    hostDirectives: [TuiWithInput],
    host: {
        '[disabled]': 'disabled()',
        '(click)': 'toggleDropdown()',
        '(input)': 'onInput()',
        '(keydown.enter)': 'keydownEnter($event)',
    },
})
export class TuiComboBoxDirective<T>
    extends TuiControl<T | string | null>
    implements TuiTextfieldAccessor<T>
{
    private readonly el = tuiInjectElement<HTMLInputElement>();
    private readonly textfield: TuiTextfieldComponent<T> = inject(TuiTextfieldComponent);
    private readonly input: TuiInputDirective<T> = inject(TuiInputDirective);
    private readonly open = inject(TuiDropdownOpen).open;
    private readonly dropdownEnabled = tuiDropdownEnabled(this.interactive);
    private readonly dropdown = inject(TuiDropdownDirective);
    private readonly handlers: TuiItemsHandlers<T | string> = inject(TUI_ITEMS_HANDLERS);
    private readonly datalist = tuiInjectAuxiliary<TuiDataListAccessor<T>>(
        (x) => 'options' in x && isSignal(x.options),
    );

    private readonly options = computed(
        () =>
            this.datalist()
                ?.options()
                .filter((x) => !this.handlers.disabledItemHandler()(x)) ?? [],
    );

    protected readonly matchingEffect = effect(() => {
        const options = this.options();
        const matcher = this.matcher();

        if (!this.datalist() || !matcher) {
            return;
        }

        const text = this.textfield.value();
        const option = options.find((x) => matcher(x, text, this.handlers.stringify()));
        const value = untracked(this.value);
        const unchanged = this.stringify(value) === text;
        const fallback = this.strict() || !text ? null : text;

        if (option == null) {
            /**
             * Don't clear already not-null form control value on a new `this.options()` array.
             * Otherwise, `ComboBox` becomes incompatible with virtual scroll
             * (which displays large lists of elements by only rendering the items that fit on-screen).
             * Users are still able to patch form value with `null` on new items if they wish such behavior.
             */
            this.onChange(unchanged ? value : fallback);
        } else if (value == null || !this.handlers.identityMatcher()(option, value)) {
            this.textfield['accessor']()?.setValue(option);
        }
    });

    protected readonly newValueEffect = effect(() => {
        const stringified = this.stringify(this.value());

        this.textfield.value.update((x) => stringified || x);
    });

    protected readonly blurEffect = effect(() => {
        const incomplete = untracked(
            () => this.strict() && this.textfield.value() && this.value() === null,
        );

        if (!this.textfield.focused() && incomplete) {
            this.el.value = '';
            this.el.dispatchEvent(new Event('input', {bubbles: true}));
            this.toggleDropdown(false);
        }
    });

    public readonly strict = input(true);
    public readonly matcher = input<TuiStringMatcher<T> | null>(TUI_STRICT_MATCHER);

    public setValue(value: T | null): void {
        this.input.setValue(value);
        this.onChange(value);

        if (!value) {
            this.toggleDropdown(true);
        }
    }

    public override writeValue(value: T | string | null): void {
        const reset = this.control.pristine && this.control.untouched && !value;
        const changed = untracked(() => value !== this.value());

        if (changed || reset) {
            super.writeValue(value);
            untracked(() => this.textfield.value.set(this.stringify(value)));
        }
    }

    protected onInput(): void {
        this.toggleDropdown(true);

        if (!this.strict() && !this.options().length) {
            this.onChange(this.el.value || null);
        }
    }

    protected toggleDropdown(open = !this.open()): void {
        if (this.dropdownEnabled() && this.dropdown.content()) {
            this.open.set(open);
        }
    }

    protected keydownEnter(event: KeyboardEvent): void {
        if (!this.open()) {
            return;
        }

        event.preventDefault();

        const options = this.options();

        if (options.length === 1 && tuiIsPresent(options[0])) {
            this.textfield.handleOption(options[0]);
        }
    }

    private stringify(value?: T | string | null): string {
        return value == null ? '' : this.handlers.stringify()(value);
    }
}
