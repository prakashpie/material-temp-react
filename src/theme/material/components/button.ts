/**
 * Button Theme Definition (Tailwind Variants Config)
 * Refactored for Layered Architecture (Material 3 Design)
 */
export const button = {
    slots: {
        // 1. Container (Layout & Sizing)
        base: 'relative inline-flex items-center justify-center font-medium transition-all duration-200 ease-standard cursor-pointer align-middle select-none',

        // 2. Visual Layers (Absolute positioning)
        outline: 'absolute inset-0 z-0 transition-inherit rounded-[inherit] border-solid border-gray-200',
        background: 'absolute inset-0 z-0 transition-inherit rounded-[inherit]',
        stateLayer: 'absolute inset-0 z-0 rounded-[inherit] transition-colors', // Overlay for hover/active
        ripple: 'z-0', // Ripple component handles its own positioning, usually absolute
        focusRing: 'absolute inset-0 z-10 rounded-[inherit] pointer-events-none hidden focus-visible:block ring-3 ring-secondary ring-offset-2',

        // 3. Content Layer (Sits on top)
        content: 'relative z-20 flex items-center gap-inherit justify-center w-full',
        label: '',
        icon: 'flex items-center justify-center',
        spinner: 'animate-spin',
    },

    variants: {
        variant: {
            filled: {
                background: 'absolute inset-0 bg-[var(--comp-button-filled-container-color)]',
                content: 'text-[var(--comp-button-filled-label-color)]',
                stateLayer: 'hover:bg-[var(--comp-button-filled-label-color)]/10 active:bg-[var(--comp-button-filled-label-color)]/10',
                ripple: 'bg-[var(--comp-button-filled-label-color)]',
            },
            outlined: {
                background: 'border border-[var(--comp-button-outlined-outline-color)] bg-transparent',
                content: 'text-[var(--comp-button-outlined-label-color)]',
                stateLayer: 'hover:bg-[var(--comp-button-outlined-label-color)]/10 active:bg-[var(--comp-button-outlined-label-color)]/10',
                ripple: 'bg-[var(--comp-button-outlined-label-color)]',
            },
            text: {
                background: 'bg-transparent',
                content: 'text-[var(--comp-button-text-label-color)]',
                stateLayer: 'hover:bg-[var(--comp-button-text-label-color)]/10 active:bg-[var(--comp-button-text-label-color)]/10',
                ripple: 'bg-[var(--comp-button-text-label-color)]',
            },
            elevated: {
                background: 'bg-[var(--comp-button-elevated-container-color)] shadow-elevation-1 hover:shadow-elevation-2',
                content: 'text-[var(--comp-button-elevated-label-color)]',
                stateLayer: 'hover:bg-[var(--comp-button-elevated-label-color)]/10 active:bg-[var(--comp-button-elevated-label-color)]/10',
                ripple: 'bg-[var(--comp-button-elevated-label-color)]',
            },
            tonal: {
                background: 'bg-[var(--comp-button-tonal-container-color)]',
                content: 'text-[var(--comp-button-tonal-label-color)]',
                stateLayer: 'hover:bg-[var(--comp-button-tonal-label-color)]/10 active:bg-[var(--comp-button-tonal-label-color)]/10',
                ripple: 'bg-[var(--comp-button-tonal-label-color)]',
            },
        },

        size: {
            xs: { base: 'h-7 px-3 text-label-small gap-1.5' },
            sm: { base: 'h-8 px-4 text-label-medium gap-2' },
            md: { base: 'h-10 px-6 text-label-large gap-2' },
            lg: { base: 'h-12 px-8 text-body-large gap-2' },
            xl: { base: 'h-14 px-9 text-body-large gap-2.5' },
            icon: { base: 'h-10 w-10 p-0 rounded-full' },
        },

        shape: {
            round: { base: 'rounded-full' },
            square: { base: 'rounded-xl' },
        },

        block: {
            true: { base: 'w-full flex' },
        },

        // Selected state (mostly for tonal/outlined toggle buttons)
        selected: {
            true: {},
            false: {}
        },

        // Disabled State
        // Note: We move disabled logic here to override layers
        disabled: {
            true: {
                base: 'cursor-not-allowed shadow-none',
                background: 'bg-[var(--comp-button-disabled-container-color)] border-[var(--comp-button-disabled-outline-color)]', // Generic fallback
                content: 'text-[var(--comp-button-disabled-label-color)]',
                stateLayer: 'hover:bg-transparent', // Disable hover state
            }
        },

        softDisabled: {
            true: {
                base: 'cursor-not-allowed opacity-50',
                stateLayer: 'hover:bg-transparent',
            },
        },

        loading: {
            true: { base: 'cursor-wait' },
        }
    },

    compoundVariants: [
        // --- Disabled Specifics per Variant ---
        {
            disabled: true,
            variant: 'outlined',
            class: {
                background: 'bg-transparent border-[var(--comp-button-disabled-outline-color)]'
            }
        },
        {
            disabled: true,
            variant: 'text',
            class: {
                background: 'bg-transparent'
            }
        },

        // --- Selected States ---
        {
            variant: 'tonal',
            selected: true,
            class: {
                background: 'bg-[var(--comp-button-tonal-selected-container-color)] icon:hidden', // Example override
                content: 'text-[var(--comp-button-tonal-selected-label-color)]',
                ripple: 'bg-[var(--comp-button-tonal-selected-label-color)]'
            },
        },

        // --- Shape Morphing ---
        { shape: 'square', size: ['xs', 'sm'], class: { base: 'rounded-[12px] active:rounded-[8px]' } },
        { shape: 'square', size: 'md', class: { base: 'rounded-[16px] active:rounded-[12px]' } },
        { shape: 'square', size: ['lg', 'xl'], class: { base: 'rounded-[28px] active:rounded-[16px]' } },
    ],

    defaultVariants: {
        variant: 'filled',
        size: 'md',
        shape: 'round',
        selected: false,
        block: false,
        loading: false,
        disabled: false,
    },
};
