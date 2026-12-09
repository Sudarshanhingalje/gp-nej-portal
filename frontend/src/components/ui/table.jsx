export function Table({ className = '', children }) {
  return (
    <div className="w-full overflow-x-auto rounded-md border border-[var(--color-border)] bg-[var(--color-surface)]">
      <table className={`w-full border-collapse text-left text-base ${className}`}>{children}</table>
    </div>
  );
}

export function TableHead({ children }) {
  return (
    <thead className="bg-[var(--color-primary)] text-white">
      <tr>{children}</tr>
    </thead>
  );
}

export function TableHeaderCell({ className = '', children }) {
  return <th className={`px-4 py-3 font-semibold ${className}`}>{children}</th>;
}

export function TableBody({ children }) {
  return <tbody className="divide-y divide-[var(--color-border)]">{children}</tbody>;
}

export function TableRow({ className = '', children }) {
  return <tr className={`hover:bg-[var(--color-surface-muted)] ${className}`}>{children}</tr>;
}

export function TableCell({ className = '', children }) {
  return <td className={`px-4 py-3 align-top ${className}`}>{children}</td>;
}
