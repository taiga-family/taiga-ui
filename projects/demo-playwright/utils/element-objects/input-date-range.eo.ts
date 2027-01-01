import {expect, type Locator} from '@playwright/test';

export class TuiInputDateRangeEO {
    public readonly textfield = this.host.getByRole('combobox');

    public readonly calendar = this.host
        .page()
        .locator('tui-calendar-range, tui-mobile-calendar');

    public readonly items = this.calendar.locator(
        '[automation-id="tui-calendar-range__menu"]',
    );

    public readonly template = this.host.locator('.t-template');

    constructor(public readonly host: Locator) {}

    public async getItems(): Promise<Locator[]> {
        const dataList = this.calendar.locator(
            '[automation-id="tui-calendar-range__menu"]',
        );

        await expect(dataList).toBeAttached();

        return dataList.locator('[tuiOption]').all();
    }

    public async selectItem(index: number): Promise<void> {
        const items = await this.getItems();

        await items[index]?.click();
    }

    public async itemHasCheckmark(index: number): Promise<boolean> {
        const items = await this.getItems();
        const count =
            (await items[index]
                ?.locator('[automation-id="tui-calendar-range__checkmark"]')
                .count()) ?? 0;

        return count > 0;
    }

    public async getAriaChecked(index: number): Promise<string | null> {
        const items = await this.getItems();

        return (await items[index]?.getAttribute('aria-checked')) ?? null;
    }
}
