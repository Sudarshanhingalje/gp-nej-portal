export function Card({ className = '', children, ...props }) {
  return (
    <div
      className={`rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] shadow-xs ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ className = '', children }) {
  return <div className={`border-b border-[var(--color-border)] px-5 py-4 ${className}`}>{children}</div>;
}

export function CardContent({ className = '', children }) {
  return <div className={`p-5 ${className}`}>{children}</div>;
}
