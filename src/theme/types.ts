export interface ReferenceColors {
    primary: Record<number, string>;
    secondary: Record<number, string>;
    tertiary: Record<number, string>;
    neutral: Record<number, string>;
    neutralVariant: Record<number, string>;
    error: Record<number, string>;
}

export interface SystemColors {
    primary: string;
    onPrimary: string;
    primaryContainer: string;
    onPrimaryContainer: string;

    secondary: string;
    onSecondary: string;
    secondaryContainer: string;
    onSecondaryContainer: string;

    tertiary: string;
    onTertiary: string;
    tertiaryContainer: string;
    onTertiaryContainer: string;

    error: string;
    onError: string;
    errorContainer: string;
    onErrorContainer: string;

    background: string;
    onBackground: string;
    surface: string;
    onSurface: string;
    surfaceVariant: string;
    onSurfaceVariant: string;
    outline: string;
    outlineVariant: string;

    inverseSurface: string;
    inverseOnSurface: string;
    inversePrimary: string;

    scrim: string;
    shadow: string;
}

export interface Shapes {
    corner: {
        none: string;
        extraSmall: string;
        small: string;
        medium: string;
        large: string;
        extraLarge: string;
        full: string;
    };
}

export interface Typography {
    // Simplification for now: each entry is a font shorthand or font-family
    // In a full system, this would be { family, weight, size, height, tracking }
    displayLarge: string;
    displayMedium: string;
    displaySmall: string;

    headlineLarge: string;
    headlineMedium: string;
    headlineSmall: string;

    titleLarge: string;
    titleMedium: string;
    titleSmall: string;

    labelLarge: string;
    labelMedium: string;
    labelSmall: string;

    bodyLarge: string;
    bodyMedium: string;
    bodySmall: string;
}

export interface ComponentTokens {
    [key: string]: any;
}

export interface Theme {
    ref: {
        palette: ReferenceColors;
    };
    sys: {
        color: SystemColors;
        shape: Shapes;
        typescale: Typography;
    };
    comp: ComponentTokens;
}

// Partial type for user overrides
export type ThemeConfig = DeepPartial<Theme>;

type DeepPartial<T> = {
    [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};
