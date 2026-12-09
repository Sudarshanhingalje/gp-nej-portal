import * as TabsPrimitive from '@radix-ui/react-tabs';

export const Tabs = TabsPrimitive.Root;

export function TabsList({ className = '', children, ...props }) {
  return (
    <TabsPrimitive.List
      className={`inline-flex flex-wrap gap-2 rounded border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-1 ${className}`}
      {...props}
    >
      {children}
    </TabsPrimitive.List>
  );
}

export function TabsTrigger({ className = '', children, ...props }) {
  return (
    <TabsPrimitive.Trigger
      className={`min-h-[40px] cursor-pointer rounded px-4 py-1.5 text-sm font-semibold text-[var(--color-text)] transition-colors data-[state=active]:bg-[var(--color-primary)] data-[state=active]:text-white ${className}`}
      {...props}
    >
      {children}
    </TabsPrimitive.Trigger>
  );
}

export const TabsContent = TabsPrimitive.Content;
