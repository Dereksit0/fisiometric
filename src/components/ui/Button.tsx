import React from 'react';

type ButtonVariant = 'primary' | 'outline' | 'black';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href: string;
  children: React.ReactNode;
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'btn-gold rounded-lg font-semibold',
  outline:
    'rounded-lg font-semibold border border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-black transition-colors duration-200',
  black:
    'rounded-lg font-semibold bg-brand-black text-brand-gold border border-brand-gold/40 hover:border-brand-gold transition-colors duration-200',
};

export function Button({
  variant = 'primary',
  size = 'md',
  href,
  children,
  className = '',
  ...props
}: ButtonProps) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
