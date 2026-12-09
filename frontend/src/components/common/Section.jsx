export function Section({ id, className = '', bg = 'default', children }) {
  const bgClass =
    bg === 'muted'
      ? 'bg-[var(--color-surface-muted)]'
      : bg === 'primary'
        ? 'bg-[var(--color-primary)] text-white'
        : bg === 'surface'
          ? 'bg-[var(--color-surface)]'
          : '';

  return (
    <section id={id} className={`py-8 md:py-10 ${bgClass} ${className}`}>
      <div className="mx-auto w-full max-w-[1440px] px-3 sm:px-6 lg:px-10">{children}</div>
    </section>
  );
}
