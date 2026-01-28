// System Color Tokens
// These map semantic roles to reference palette colors.

import { palette } from '../ref/palette';

// Light Mode Mappings
export const sysColor = {
  primary: palette.primary[40],
  onPrimary: palette.primary[100],
  primaryContainer: palette.primary[90],
  onPrimaryContainer: palette.primary[10],

  secondary: palette.secondary[40],
  onSecondary: palette.secondary[100],
  secondaryContainer: palette.secondary[90],
  onSecondaryContainer: palette.secondary[10],

  tertiary: palette.tertiary[40],
  onTertiary: palette.tertiary[100],
  tertiaryContainer: palette.tertiary[90],
  onTertiaryContainer: palette.tertiary[10],

  error: palette.error[40],
  onError: palette.error[100],
  errorContainer: palette.error[90],
  onErrorContainer: palette.error[10],

  background: palette.neutral[98],
  onBackground: palette.neutral[10],

  surface: palette.neutral[98],
  onSurface: palette.neutral[10],

  surfaceVariant: palette.neutralVariant[90],
  onSurfaceVariant: palette.neutralVariant[30],

  outline: palette.neutralVariant[50],
  outlineVariant: palette.neutralVariant[80],

  inverseSurface: palette.neutral[20],
  inverseOnSurface: palette.neutral[95],
  inversePrimary: palette.primary[80],

  // Surface Containers
  surfaceContainerLowest: palette.neutral[100],
  surfaceContainerLow: palette.neutral[96],
  surfaceContainer: palette.neutral[94],
  surfaceContainerHigh: palette.neutral[92],
  surfaceContainerHighest: palette.neutral[90],

  // Scrim / Shadow
  scrim: palette.neutral[0],
  shadow: palette.neutral[0],
};

// Dark Mode Mappings (MD3 Spec)
export const sysColorDark = {
  primary: palette.primary[80],
  onPrimary: palette.primary[20],
  primaryContainer: palette.primary[30],
  onPrimaryContainer: palette.primary[90],

  secondary: palette.secondary[80],
  onSecondary: palette.secondary[20],
  secondaryContainer: palette.secondary[30],
  onSecondaryContainer: palette.secondary[90],

  tertiary: palette.tertiary[80],
  onTertiary: palette.tertiary[20],
  tertiaryContainer: palette.tertiary[30],
  onTertiaryContainer: palette.tertiary[90],

  error: palette.error[80],
  onError: palette.error[20],
  errorContainer: palette.error[30],
  onErrorContainer: palette.error[90],

  background: palette.neutral[6],
  onBackground: palette.neutral[90],

  surface: palette.neutral[6],
  onSurface: palette.neutral[90],

  surfaceVariant: palette.neutralVariant[30],
  onSurfaceVariant: palette.neutralVariant[80],

  outline: palette.neutralVariant[60],
  outlineVariant: palette.neutralVariant[30],

  inverseSurface: palette.neutral[90],
  inverseOnSurface: palette.neutral[20],
  inversePrimary: palette.primary[40],

  // Surface Containers (Dark)
  surfaceContainerLowest: palette.neutral[4],
  surfaceContainerLow: palette.neutral[10],
  surfaceContainer: palette.neutral[12],
  surfaceContainerHigh: palette.neutral[17],
  surfaceContainerHighest: palette.neutral[22],

  // Scrim / Shadow
  scrim: palette.neutral[0],
  shadow: palette.neutral[0],
};
