import"./chunk-LQ6M4NCU.js";var n=`<form
    tuiForm
    [formGroup]="form"
>
    <tui-textfield>
        <label tuiLabel>Single month</label>
        <input
            formControlName="single"
            tuiInputMonth
        />
        <tui-calendar
            *tuiDropdown
            new
            tuiMonthPicker
            [max]="max"
            [min]="min"
        />
    </tui-textfield>

    <tui-textfield>
        <label tuiLabel>Month range</label>
        <input
            formControlName="range"
            tuiInputMonthRange
        />
        <tui-calendar
            *tuiDropdown
            new
            tuiMonthPicker
            [max]="max"
            [maxLength]="6"
            [min]="min"
            [minLength]="3"
        />
    </tui-textfield>
</form>
`;export{n as default};
