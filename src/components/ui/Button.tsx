import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'ghost' | 'subtle';
type Size = 'md' | 'lg';

interface ButtonBaseProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
}

const base =
  'group inline-flex items-center justify-center gap-2 rounded-lg font-medium tracking-tight transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 disabled:opacity-50 disabled:pointer-events-none select-none';

const variants: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-accent to-accent-soft text-white shadow-[0_10px_28px_-10px_rgba(2,132,199,0.55)] hover:brightness-110 hover:shadow-[0_14px_34px_-10px_rgba(2,132,199,0.7)] active:scale-[0.98]',
  ghost:
    'border border-line-strong bg-surface/90 text-fg shadow-xs hover:border-accent/60 hover:bg-surface-2 hover:text-accent active:scale-[0.98]',
  subtle: 'text-muted hover:text-fg hover:bg-surface-2 active:scale-[0.98]',
};

const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-[0.95rem]',
};

interface ButtonProps extends ButtonBaseProps {
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  disabled?: boolean;
  'aria-label'?: string;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  type = 'button',
  onClick,
  disabled,
  'aria-label': ariaLabel,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      {children}
    </button>
  );
}

interface LinkButtonProps extends ButtonBaseProps {
  href: string;
  external?: boolean;
  download?: boolean;
  'aria-label'?: string;
}

export function LinkButton({
  children,
  variant = 'primary',
  size = 'md',
  className,
  href,
  external,
  download,
  'aria-label': ariaLabel,
}: LinkButtonProps) {
  const rel = external ? 'noopener noreferrer' : undefined;
  const target = external ? '_blank' : undefined;
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      download={download || undefined}
      aria-label={ariaLabel}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      {children}
    </a>
  );
}
