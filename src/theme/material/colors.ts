import { ReferenceColors, SystemColors } from '../types';

export const reference: ReferenceColors = {
    primary: {
        40: '#6750A4',
        80: '#D0BCFF',
        // In a full implementation, we'd have 0-100 scales here
    },
    secondary: {
        40: '#625B71',
    },
    tertiary: {
        40: '#7D5260',
    },
    neutral: {
        10: '#1D1B20',
        90: '#E6E1E5',
        98: '#F3F2F6', // Surface Low
        99: '#FFFBFE', // Surface
    },
    neutralVariant: {
        30: '#49454F',
        50: '#79747E',
        80: '#CAC4D0', // Outline variant
        90: '#E7E0EC', // Surface Variant
    },
    error: {
        40: '#B3261E',
    },
};

export const system: SystemColors = {
    primary: reference.primary[40],
    onPrimary: '#FFFFFF',
    primaryContainer: '#EADDFF',
    onPrimaryContainer: '#21005D',

    secondary: reference.secondary[40],
    onSecondary: '#FFFFFF',
    secondaryContainer: '#E8DEF8',
    onSecondaryContainer: '#1D192B',

    tertiary: '#7D5260',
    onTertiary: '#FFFFFF',
    tertiaryContainer: '#FFD8E4',
    onTertiaryContainer: '#31111D',

    error: reference.error[40],
    onError: '#FFFFFF',
    errorContainer: '#F9DEDC',
    onErrorContainer: '#410E0B',

    background: '#FFFBFE', // Neutral 99
    onBackground: '#1C1B1F', // Neutral 10

    surface: '#FFFBFE',
    onSurface: '#1C1B1F',

    surfaceVariant: '#E7E0EC', // NV 90
    onSurfaceVariant: '#49454F', // NV 30

    outline: '#79747E', // NV 50
    outlineVariant: '#CAC4D0', // NV 80

    inverseSurface: '#313033', // Neutral 20
    inverseOnSurface: '#F4EFF4', // Neutral 95
    inversePrimary: '#D0BCFF', // Primary 80

    scrim: '#000000',
    shadow: '#000000',
};
