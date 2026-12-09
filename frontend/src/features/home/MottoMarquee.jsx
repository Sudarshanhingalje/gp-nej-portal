import {
  Handshake,
  Home,
  Leaf,
  Megaphone,
  ShieldCheck,
  TrendingUp,
  Users,
  Wrench,
} from 'lucide-react';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';

const MOTTO_PILLS = [
  {
    id: 'm1',
    icon: Users,
    text: {
      mr: 'ग्रामपंचायत – लोकशाहीची खरी ताकद',
      en: 'Gram Panchayat – True Strength of Democracy',
      hi: 'ग्राम पंचायत – लोकतंत्र की सच्ची ताकत',
    },
  },
  {
    id: 'm2',
    icon: TrendingUp,
    text: {
      mr: 'गावाचा विकास, ग्रामपंचायतीचा उद्देश',
      en: 'Village Development, Gram Panchayat’s Mission',
      hi: 'गाँव का विकास, ग्राम पंचायत का उद्देश्य',
    },
  },
  {
    id: 'm3',
    icon: Handshake,
    text: {
      mr: 'प्रत्येक नागरिकाचा सहभाग, ग्रामपंचायतीचा आधार',
      en: 'Every Citizen’s Participation, Panchayat’s Foundation',
      hi: 'हर नागरिक की भागीदारी, ग्राम पंचायत का आधार',
    },
  },
  {
    id: 'm4',
    icon: Home,
    text: {
      mr: 'ग्रामपंचायत – स्वावलंबी गावासाठी',
      en: 'Gram Panchayat – For a Self-Reliant Village',
      hi: 'ग्राम पंचायत – स्वावलंबी गाँव के लिए',
    },
  },
  {
    id: 'm5',
    icon: Wrench,
    text: {
      mr: 'गावासाठी काम, ग्रामपंचायतीचा ध्यास',
      en: 'Working for the Village, Panchayat’s Dedication',
      hi: 'गाँव के लिए कार्य, ग्राम पंचायत का ध्येय',
    },
  },
  {
    id: 'm6',
    icon: Megaphone,
    text: {
      mr: 'ग्रामपंचायत – गावाचा आवाज',
      en: 'Gram Panchayat – Voice of the Village',
      hi: 'ग्राम पंचायत – गाँव की आवाज़',
    },
  },
  {
    id: 'm7',
    icon: Leaf,
    text: {
      mr: 'स्वच्छता आणि विकास, ग्रामपंचायतीचे ध्येय',
      en: 'Cleanliness and Progress, Gram Panchayat’s Goal',
      hi: 'स्वच्छता और विकास, ग्राम पंचायत का लक्ष्य',
    },
  },
  {
    id: 'm8',
    icon: ShieldCheck,
    text: {
      mr: 'पारदर्शक व जबाबदार प्रशासन',
      en: 'Transparent and Accountable Administration',
      hi: 'पारदर्शी और जवाबदेह प्रशासन',
    },
  },
];

export function MottoMarquee() {
  const language = useUiStore((s) => s.language);

  return (
    <div className="w-full border-y border-[#E2E8F0] bg-[var(--color-surface)] py-3 sm:py-3.5">
      <div className="gp-marquee-wrapper mx-auto max-w-[1440px] overflow-hidden px-3 sm:px-6 lg:px-10">
        <div className="gp-marquee-track items-center gap-3 pr-3 sm:gap-4 sm:pr-4">
          {[...MOTTO_PILLS, ...MOTTO_PILLS].map((pill, idx) => {
            const Icon = pill.icon;
            return (
              <div
                key={`${pill.id}-${idx}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1F8A82] px-4 py-2 text-xs font-semibold whitespace-nowrap text-white shadow-xs transition-colors hover:bg-[#17726B] sm:px-5 sm:py-2.5 sm:text-sm"
              >
                <Icon className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
                <span>{localize(pill.text, language)}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
