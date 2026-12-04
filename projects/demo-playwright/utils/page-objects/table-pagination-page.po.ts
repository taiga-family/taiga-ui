import {type Locator} from '@playwright/test';
import {TUI_DROPDOWN_LOCATORS} from '@taiga-ui/testing/locators';

export class TuiTablePaginationPO {
    public readonly linesPerPageButton = this.host.locator(
        '[automation-id=tui-table-pagination__lines-per-page-wrapper] button[tuiLink]',
    );

    public readonly linesPerPageDropdown = this.host
        .page()
        .locator(TUI_DROPDOWN_LOCATORS.HOST);

    constructor(private readonly host: Locator) {}
}
