import React from 'react';
import { Button as HeadlessButton } from '@headlessui/react';
import { cn } from '../../lib/utils';
import { tv, type VariantProps } from 'tailwind-variants';
import Ripple from '../ripple/Ripple';

const buttonVariants = tv({
  base: 'relative inline-flex items-center justify-center font-medium transition-all duration-200 ease-standard focus:outline-none focus-visible:ring-3 focus-visible:ring-secondary focus-visible:ring-offset-2 cursor-pointer overflow-hidden disabled:cursor-not-allowed disabled:shadow-none',
  variants: {
    variant: {
      filled: 'bg-[var(--md-comp-button-filled-container-color)] text-[var(--md-comp-button-filled-label-color)] hover:bg-[var(--md-comp-button-filled-container-color)]/90 hover:shadow-elevation-1 disabled:bg-[var(--md-comp-button-disabled-container-color)] disabled:text-[var(--md-comp-button-disabled-label-color)]',
      outlined: 'border border-[var(--md-comp-button-outlined-outline-color)] text-[var(--md-comp-button-outlined-label-color)] hover:bg-[var(--md-comp-button-outlined-label-color)]/10 hover:border-[var(--md-comp-button-outlined-outline-color)] focus-visible:ring-secondary disabled:border-[var(--md-comp-button-disabled-outline-color)] disabled:text-[var(--md-comp-button-disabled-label-color)] disabled:bg-transparent',
      text: 'text-[var(--md-comp-button-text-label-color)] hover:bg-[var(--md-comp-button-text-label-color)]/10 disabled:text-[var(--md-comp-button-disabled-label-color)] disabled:bg-transparent',
      elevated: 'bg-[var(--md-comp-button-elevated-container-color)] text-[var(--md-comp-button-elevated-label-color)] shadow-elevation-1 hover:shadow-elevation-2 hover:bg-[var(--md-comp-button-elevated-container-color)]/80 disabled:bg-[var(--md-comp-button-disabled-container-color)] disabled:text-[var(--md-comp-button-disabled-label-color)] disabled:shadow-none',
      tonal: 'bg-[var(--md-comp-button-tonal-container-color)] text-[var(--md-comp-button-tonal-label-color)] hover:bg-[var(--md-comp-button-tonal-container-color)]/80 hover:shadow-elevation-1 disabled:bg-[var(--md-comp-button-disabled-container-color)] disabled:text-[var(--md-comp-button-disabled-label-color)]',
    },
    size: {
      xs: 'h-7 px-3 text-label-small gap-1.5',
      sm: 'h-8 px-4 text-label-medium gap-2',
      md: 'h-10 px-6 text-label-large gap-2',
      lg: 'h-12 px-8 text-body-large gap-2',
      xl: 'h-14 px-9 text-body-large gap-2.5',
      icon: 'h-10 w-10 p-0 rounded-full',
    },
    shape: {
      round: 'rounded-full',
      square: 'rounded-xl',
    },
    block: {
      true: 'w-full flex',
    },
    selected: {
      true: '',
      false: '',
    },
    softDisabled: {
      true: 'cursor-not-allowed opacity-50',
    },
    loading: {
      true: 'cursor-wait',
    }
  },
  compoundVariants: [
    // --- Shape Morphing on Press (Active State) ---
    { shape: 'square', size: ['xs', 'sm'], class: 'rounded-[12px] active:rounded-[8px]' },
    { shape: 'square', size: 'md', class: 'rounded-[16px] active:rounded-[12px]' },
    { shape: 'square', size: ['lg', 'xl'], class: 'rounded-[28px] active:rounded-[16px]' },

    // --- Toggle States (Selected) ---
    {
      variant: 'tonal',
      selected: true,
      class: 'bg-[var(--md-comp-button-tonal-selected-container-color)] text-[var(--md-comp-button-tonal-selected-label-color)] hover:bg-[var(--md-comp-button-tonal-selected-container-color)]/90',
    },
    {
      variant: 'outlined',
      selected: true,
      class: 'bg-[var(--md-comp-button-outlined-selected-container-color)] text-[var(--md-comp-button-outlined-selected-label-color)] border-transparent hover:bg-[var(--md-comp-button-outlined-selected-container-color)]/90',
    },
    {
      variant: 'filled',
      selected: true,
      class: 'bg-[var(--md-comp-button-filled-container-color)] text-[var(--md-comp-button-filled-label-color)]',
    },

    // --- Soft Disabled Overrides ---
    {
      softDisabled: true,
      variant: 'filled',
      class: 'bg-[var(--md-comp-button-disabled-container-color)] text-[var(--md-comp-button-disabled-label-color)] shadow-none hover:shadow-none hover:bg-[var(--md-comp-button-disabled-container-color)]',
    },
    {
      softDisabled: true,
      variant: 'outlined',
      class: 'border-[var(--md-comp-button-disabled-outline-color)] text-[var(--md-comp-button-disabled-label-color)] hover:bg-transparent hover:border-[var(--md-comp-button-disabled-outline-color)]',
    },
    {
      softDisabled: true,
      variant: 'text',
      class: 'text-[var(--md-comp-button-disabled-label-color)] hover:bg-transparent',
    },
    {
      softDisabled: true,
      variant: 'elevated',
      class: 'bg-[var(--md-comp-button-disabled-container-color)] text-[var(--md-comp-button-disabled-label-color)] shadow-none hover:shadow-none hover:bg-[var(--md-comp-button-disabled-container-color)]',
    },
    {
      softDisabled: true,
      variant: 'tonal',
      class: 'bg-[var(--md-comp-button-disabled-container-color)] text-[var(--md-comp-button-disabled-label-color)] hover:bg-[var(--md-comp-button-disabled-container-color)]',
    }
  ],
  defaultVariants: {
    variant: 'filled',
    size: 'md',
    shape: 'round',
    selected: false,
    block: false,
    loading: false,
  },
});

// Simple Spinner Component (Internal)
const Spinner = ({ className }: { className?: string }) => (
  <svg className={cn("animate-spin", className)} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  disableRipple?: boolean;
  href?: string;
  target?: string;
  download?: string;
  icon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  softDisabled?: boolean;
  selected?: boolean;
  loading?: boolean;
  loadingText?: string;
}

const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({ className, variant, size, shape, selected, block, loading, loadingText, disableRipple = false, children, href, icon, trailingIcon, softDisabled, ...props }, ref) => {

    // Ripple color logic
    let rippleColor = 'bg-current';
    if (variant === 'filled') rippleColor = 'bg-white';
    if (variant === 'tonal' && selected) rippleColor = 'bg-white';
    if (variant === 'outlined' && selected) rippleColor = 'bg-inverse-on-surface';
    if (variant === 'outlined' && !selected) rippleColor = 'bg-current';

    const isLink = !!href;
    const Component = isLink ? 'a' : HeadlessButton;

    // If softDisabled is true, we don't pass the standard 'disabled' attribute
    const isDisabled = props.disabled || softDisabled || loading;
    const showRipple = !disableRipple && !isDisabled;

    return (
      // @ts-ignore - HeadlessButton types are tricky with polymorphism
      <Component
        ref={ref}
        href={href}
        className={cn(buttonVariants({ variant, size, shape, selected, block, loading, softDisabled, className }))}
        aria-disabled={softDisabled || loading ? true : undefined}
        aria-pressed={selected}
        disabled={loading ? true : props.disabled}
        {...props}
      >
        {showRipple && <Ripple color={rippleColor} />}

        <span className="relative z-10 flex items-center gap-inherit justify-center w-full">
          {loading ? (
            <Spinner className="w-5 h-5" />
          ) : (
            icon && <span className="flex items-center justify-center">{icon}</span>
          )}

          {loading && loadingText ? loadingText : children}

          {!loading && trailingIcon && <span className="flex items-center justify-center">{trailingIcon}</span>}
        </span>
      </Component>
    );
  }
);

Button.displayName = 'Button';

export default Button;
