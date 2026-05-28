interface SectionWrapperProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  background?: 'dark' | 'dark-2';
}

export function SectionWrapper({
  children,
  id,
  className = '',
  background = 'dark',
}: SectionWrapperProps) {
  const bgClass =
    background === 'dark' ? 'bg-brand-dark' : 'bg-brand-dark-2';

  return (
    <section
      id={id}
      className={`${bgClass} py-20 lg:py-28 ${className}`}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">{children}</div>
    </section>
  );
}
