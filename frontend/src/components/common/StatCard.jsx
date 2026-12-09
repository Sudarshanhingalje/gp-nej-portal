import { Card, CardContent } from '../ui/card';

const ACCENT_THEMES = {
  navy: {
    border: 'border-l-4 border-l-[#012348]',
    icon: 'bg-[#EEF3FA] text-[#012348]',
    value: 'text-[#012348]',
  },
  emerald: {
    border: 'border-l-4 border-l-[#059669]',
    icon: 'bg-[#ECFDF5] text-[#047857]',
    value: 'text-[#065F46]',
  },
  amber: {
    border: 'border-l-4 border-l-[#D97706]',
    icon: 'bg-[#FFFBEB] text-[#B45309]',
    value: 'text-[#92400E]',
  },
  indigo: {
    border: 'border-l-4 border-l-[#4F46E5]',
    icon: 'bg-[#EEF2FF] text-[#4338CA]',
    value: 'text-[#312E81]',
  },
};

export function StatCard({ icon: Icon, value, label, accent = 'navy' }) {
  const theme = ACCENT_THEMES[accent] || ACCENT_THEMES.navy;

  return (
    <Card
      className={`overflow-hidden border border-[#E2E8F0] bg-gradient-to-br from-white to-[#F8FAFC] shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md ${theme.border}`}
    >
      <CardContent className="flex items-center justify-between gap-3 p-4">
        <div className="min-w-0">
          <div className="text-xs font-semibold tracking-wide text-[#64748B]">{label}</div>
          <div className={`mt-1 text-2xl font-extrabold tracking-tight ${theme.value}`}>
            {value}
          </div>
        </div>
        {Icon ? (
          <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${theme.icon}`}>
            <Icon className="h-6 w-6" aria-hidden="true" />
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
