import { useMemo } from 'react';
import { useTheme } from './provider';
import { deepMerge } from './utils';
import { tv } from 'tailwind-variants';

/**
 * Hook to retrieve and merge component configuration.
 * Priority: 
 * 1. Props.ui (Instance)
 * 2. Theme.comp[name] (Global User Config override)
 * 3. Default Material Theme (Library Base - implicitly loaded via createTheme but checked here for safety)
 * 
 * @param componentName The key of the component in the theme (e.g. 'button')
 * @param propsUi The `ui` prop passed to the component instance
 * @param defaultTheme The library default theme for this component (as fallback/base)
 */
export function useComponentTheme<T>(
    componentName: string,
    defaultConfig: any,
    propsUi?: any
) {
    const theme = useTheme();

    return useMemo(() => {
        // 1. Get Global Config for this component (from ThemeProvider)
        const globalConfig = theme.comp?.[componentName] || {};

        // 2. Merge: Default <- Global <- Prop
        // We merge the *definitions* (the objects passed to tv)
        const mergedConfig = deepMerge(
            defaultConfig,
            deepMerge(globalConfig, propsUi || {})
        );

        // 3. Return the `tv` function created from the merged config
        return tv(mergedConfig);
    }, [theme, componentName, defaultConfig, propsUi]);
}
