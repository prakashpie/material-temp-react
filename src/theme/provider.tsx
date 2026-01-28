import React, { createContext, useContext, useLayoutEffect, useMemo } from 'react';
import { Theme, ThemeConfig } from './types';
import { createTheme } from './create-theme';
import { flattenTheme } from './utils';

const ThemeContext = createContext<Theme | null>(null);

interface ThemeProviderProps {
    theme?: ThemeConfig;
    children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ theme: userConfig, children }) => {
    // Merge user config with default theme
    const activeTheme = useMemo(() => createTheme(userConfig), [userConfig]);

    useLayoutEffect(() => {
        const cssVars = flattenTheme(activeTheme);
        const root = document.documentElement;

        // Inject standard CSS variables
        Object.entries(cssVars).forEach(([key, value]) => {
            root.style.setProperty(key, value);
        });

        // Cleanup: Remove them on unmount (optional, but good for switching)
        return () => {
            Object.keys(cssVars).forEach((key) => {
                root.style.removeProperty(key);
            });
        };
    }, [activeTheme]);

    return (
        <ThemeContext.Provider value={activeTheme}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};
