// Component Tokens: Button
// These map specific button properties to System Tokens.

import { sysColor } from '../sys/color';

export const compButton = {
  // Filled Button
  filled: {
    container: {
      color: sysColor.primary,
    },
    label: {
      color: sysColor.onPrimary,
    },
    // Toggle States
    unselected: {
      container: {
        color: sysColor.surfaceContainer, // Mapped from spec
      },
      label: {
        color: sysColor.onSurfaceVariant,
      }
    }
  },

  // Elevated Button
  elevated: {
    container: {
      color: sysColor.surfaceContainerLow,
    },
    label: {
      color: sysColor.primary,
    },
    pressed: {
      label: {
        color: sysColor.primary,
      }
    }
  },

  // Tonal Button
  tonal: {
    container: {
      color: sysColor.secondaryContainer,
    },
    label: {
      color: sysColor.onSecondaryContainer,
    },
    // Toggle Selected
    selected: {
      container: {
        color: sysColor.secondary,
      },
      label: {
        color: sysColor.onSecondary,
      }
    }
  },

  // Outlined Button
  outlined: {
    outline: {
      color: sysColor.outlineVariant,
    },
    label: {
      color: sysColor.onSurfaceVariant, // Updated to match spec
    },
    // Toggle Selected
    selected: {
      container: {
        color: sysColor.inverseSurface,
      },
      label: {
        color: sysColor.inverseOnSurface,
      }
    }
  },

  // Text Button
  text: {
    label: {
      color: sysColor.primary,
    }
  },

  // Disabled State (Shared)
  disabled: {
    container: {
      color: sysColor.onSurface,
      opacity: 0.1,
    },
    label: {
      color: sysColor.onSurface,
      opacity: 0.38,
    },
    outline: {
      color: sysColor.onSurface,
      opacity: 0.12,
    }
  }
};
