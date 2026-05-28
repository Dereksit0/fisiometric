interface BadgeProps {
  children: React.ReactNode;
  variant?: 'outline' | 'gold' | 'muted';
  className?: string;
}

const variantClasses = {
  outline:
    'bg-transparent text-brand-gold border border-brand-gold/60',
  gold:
    'bg-brand-gold text-brand-black border border-brand-gold',
  muted:
    'bg-brand-dark-3 text-brand-gray border border-brand-dark-3',
};

export function Badge({
  children,
  variant = 'outline',
  className = '',
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
