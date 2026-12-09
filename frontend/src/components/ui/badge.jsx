const BADGE_STYLES = {
  neutral: 'bg-[var(--color-surface-muted)] text-[var(--color-text)] border-[var(--color-border)]',
  sample: 'bg-[#FEF3C7] text-[#78350F] border-[#F59E0B]',
  danger: 'bg-[var(--color-danger)] text-white border-transparent',
  success: 'bg-[var(--color-success)] text-white border-transparent',
  primary: 'bg-[var(--color-primary)] text-white border-transparent',
};

export function Badge({ variant = 'neutral', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded border px-2.5 py-0.5 text-xs font-bold ${BADGE_STYLES[variant] || BADGE_STYLES.neutral} ${className}`}
    >
      {children}
    </span>
  );
}
