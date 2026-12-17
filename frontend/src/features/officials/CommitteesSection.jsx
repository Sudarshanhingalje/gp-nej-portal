import { useState } from 'react';
import { Phone, UserCheck, Users } from 'lucide-react';
import { formatNumber } from '../../lib/format';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Badge } from '../../components/ui/badge';
import { Dialog, DialogContent } from '../../components/ui/dialog';
import { CommitteesTree } from './CommitteesTree';

export function CommitteesSection() {
  const language = useUiStore((s) => s.language);
  const isEn = language === 'en';
  const [selected, setSelected] = useState(null);

  return (
    <div className="space-y-4">
      <p className="text-sm text-[var(--color-text-muted)]">
        {isEn
          ? '11 Committees under Gram Panchayat Mauje Nej-Shivpuri. Click any committee on the tree to view its responsibilities, chairperson, and members.'
          : 'ग्रामपंचायत मौजे नेज-शिवपुरी अंतर्गत ११ समित्या. सविस्तर माहिती, सभापती व सदस्यांची नावे पाहण्यासाठी कोणत्याही समितीवर क्लिक करा.'}
      </p>

      <CommitteesTree onSelect={setSelected} />

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent
          title={selected ? localize(selected.name, language) : ''}
          className="max-w-lg"
        >
          {selected ? (
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="neutral">
                  {isEn
                    ? `${selected.members.length + 1} Members`
                    : `${formatNumber(selected.members.length + 1, language)} सदस्य`}
                </Badge>
              </div>

              <p className="text-sm leading-relaxed text-[var(--color-text)]">
                <strong>{isEn ? 'Responsibility: ' : 'जबाबदारी: '}</strong>
                {localize(selected.responsibility, language)}
              </p>

              <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                <div className="flex items-center gap-1.5 text-sm font-bold text-[var(--color-primary)]">
                  <UserCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isEn ? 'Chairperson: ' : 'सभापती: '}
                    {localize(selected.chairperson, language)}
                  </span>
                </div>
                <a
                  href={`tel:${selected.mobile}`}
                  className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] no-underline hover:underline"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isEn ? 'Mobile: ' : 'मोबाईल: '}
                    {selected.mobile}
                  </span>
                </a>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-sm font-bold text-[#334155]">
                  <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{isEn ? 'Invitee Members:' : 'निमंत्रक सदस्य:'}</span>
                </div>
                <ol className="m-0 list-decimal space-y-1 pl-5 text-sm text-[#334155]">
                  {selected.members.map((member, idx) => (
                    <li key={idx}>{localize(member, language)}</li>
                  ))}
                </ol>
              </div>

              {selected.note ? (
                <p className="rounded border-l-2 border-amber-500 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900">
                  {localize(selected.note, language)}
                </p>
              ) : null}
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
