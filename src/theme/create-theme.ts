import { ThemeConfig, Theme } from './types';
import { materialTheme } from './material';
import { deepMerge } from './utils';

/**
 * Creates a valid theme by merging user configuration with the default Material theme.
 * @param config User overrides
 * @returns Full Theme object
 */
export function createTheme(config?: ThemeConfig): Theme {
    if (!config) return materialTheme;
    return deepMerge(materialTheme, config);
}
