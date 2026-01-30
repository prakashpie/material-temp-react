import React from 'react';
import { Button as HeadlessButton } from '@headlessui/react';
import { cn } from '../../lib/utils.ts';
import Ripple from '../ripple/Ripple';
import { useComponentTheme } from '../../theme/useComponentTheme.ts';
import { button } from '../../theme/material/components/button.ts';

// Simple Spinner Component (Internal)
const Spinner = ({ className }: { className?: string }) => (
  <svg
    className={cn('animate-spin', className)}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    ></circle>
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    ></path>
  </svg>
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  disableRipple?: boolean;
  href?: string;
  target?: string;
  download?: string;
  icon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  softDisabled?: boolean; // Prop handled by theme
  selected?: boolean; // Prop handled by theme
  loading?: boolean; // Prop handled by theme
  loadingText?: string;

  // Variant Props - explicitly defined for better DX/Intellisense or inferred
  variant?: 'filled' | 'outlined' | 'text' | 'elevated' | 'tonal';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'icon';
  shape?: 'round' | 'square';
  block?: boolean;

  // The UI prop for local overrides
  ui?: any; // DeepPartial<typeof button.slots>
}

const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      shape,
      selected,
      block,
      loading,
      loadingText,
      disableRipple = false,
      children,
      href,
      icon,
      trailingIcon,
      softDisabled,
      ui,
      ...props
    },
    ref
  ) => {
    // 1. Get merged styles from the theme system
    const {
      base,
      background,
      stateLayer,
      focusRing,
      content,
      label,
      icon: iconClass,
      spinner,
      ripple,
    } = useComponentTheme(
      'button',
      button,
      ui
    )({
      variant,
      size,
      shape,
      selected,
      block,
      loading,
      softDisabled,
      disabled: props.disabled,
      className,
    }) as any; // Cast to any to bypass generic TV slot inference issues for now

    const isLink = !!href;
    const Component = isLink ? 'a' : HeadlessButton;

    // If softDisabled is true, we don't pass the standard 'disabled' attribute to DOM
    const isDisabled = props.disabled || softDisabled || loading;
    const showRipple = !disableRipple && !isDisabled;

    return (
      // @ts-ignore - HeadlessButton types are tricky with polymorphism
      <Component
        ref={ref}
        href={href}
        className={base()}
        aria-disabled={softDisabled || loading ? true : undefined}
        aria-pressed={selected}
        disabled={loading ? true : props.disabled}
        {...props}
      >
        {/* Layer 0: Outline */}
        <span part="outline" className={outline()} aria-hidden="true" />

        {/* Layer 1: Background (Color/Border) */}
        <span part="background" className={background()} aria-hidden="true" />

        {/* Layer 2: Ripple (Feedback) */}
        {showRipple && (
          <Ripple part="ripple" color={ripple({ className: 'bg-current' })} className={ripple()} />
        )}

        {/* Layer 3: State Layer (Hover/Focus Overlay) */}
        <span part="state" className={stateLayer()} aria-hidden="true" />

        {/* Layer 4: Focus Ring (Accessibility) */}
        <span part="focus-ring" className={focusRing()} aria-hidden="true" />

        {/* Layer 5: Content (Label & Icons) */}
        <span part="content" className={content()}>
          {loading ? (
            <Spinner className={spinner()} />
          ) : (
            icon && <span className={iconClass()}>{icon}</span>
          )}

          <span part="label" className={label()}>{loading && loadingText ? loadingText : children}</span>

          {!loading && trailingIcon && <span className={iconClass()}>{trailingIcon}</span>}
        </span>
      </Component>
    );
  }
);

Button.displayName = 'Button';

export default Button;
