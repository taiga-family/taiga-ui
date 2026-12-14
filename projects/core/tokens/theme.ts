import {InjectionToken} from '@angular/core';

/**
 * Theme that a top-level `TuiRoot` writes to `data-tui-theme` attribute of `<html>`.
 * Provide an empty string to leave `<html>` untouched,
 * e.g. when the host application manages this attribute itself.
 *
 * @deprecated: writing theme to `<html>` is only needed for custom themes in addon-doc, drop in v5.
 * Set `data-tui-theme` yourself if you rely on it.
 */
export const TUI_THEME = new InjectionToken(ngDevMode ? 'TUI_THEME' : '', {
    factory: () => 'Taiga UI',
});
