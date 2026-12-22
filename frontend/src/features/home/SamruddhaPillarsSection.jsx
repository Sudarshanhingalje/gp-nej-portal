import {
  ArrowRight,
  Award,
  Droplets,
  HandHeart,
  Landmark,
  Pickaxe,
  ShieldCheck,
  Users,
  Wallet,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { localize } from '../../lib/localize';
import { Badge } from '../../components/ui/badge';
import { Card, CardContent } from '../../components/ui/card';

const PILLAR_ICONS = {
  'good-governance': ShieldCheck,
  'capable-panchayat': Wallet,
  'clean-green-water': Droplets,
  'mgnrega-convergence': Pickaxe,
  'institutional-strength': Landmark,
  'livelihood-justice': HandHeart,
  'shramdan-participation': Users,
};

export function SamruddhaPillarsSection({ data, language }) {
  const isEn = language === 'en';

  return (
    <>
      <div className="mt-10">
        <div className="mb-5">
          <h2 className="text-xl font-extrabold text-[var(--color-primary)] sm:text-2xl">
            {localize(data.pillarsTitle, language)}
          </h2>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            {localize(data.pillarsSubtitle, language)}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {data.pillars.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id] || Award;
            return (
              <Card
                key={pillar.id}
                className="flex h-full flex-col rounded-2xl border border-sky-100 bg-gradient-to-br from-white to-sky-50 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md"
              >
                <CardContent className="flex flex-1 flex-col items-start gap-3.5 p-5 sm:p-6">
                  <div className="flex w-full items-start justify-between gap-3">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E8F1FF] text-[#064A91]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center rounded-lg bg-[#0877D1] px-3 py-1 text-xs font-extrabold text-white shadow-xs">
                      {isEn ? `Pillar ${pillar.numEn}` : `घटक ${pillar.num}`} • {localize(pillar.status, language)}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-extrabold leading-snug text-[#063B73]">
                      {localize(pillar.title, language)}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {localize(pillar.desc, language)}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {pillar.metrics.map((m, idx) => (
                      <span
                        key={idx}
                        className="rounded-lg border border-sky-100 bg-white/90 px-2.5 py-1 text-xs font-semibold text-[#0759A8]"
                      >
                        {localize(m, language)}
                      </span>
                    ))}
                  </div>

                  <Link
                    to={pillar.to}
                    className="mt-auto inline-flex min-h-10 items-center gap-1.5 pt-2 text-sm font-bold text-[#0759A8] underline decoration-sky-300 underline-offset-4 hover:text-[#012348]"
                  >
                    <span>{localize(pillar.linkLabel, language)}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      <div className="mt-10 rounded-2xl border border-[#DCE6DC] bg-[#F4F7F4] p-5 sm:p-7">
        <h2 className="flex items-center gap-2 text-xl font-extrabold text-[#1E4620]">
          <Users className="h-5 w-5" aria-hidden="true" />
          <span>{localize(data.shramdanTitle, language)}</span>
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {data.shramdanItems.map((item) => (
            <Card key={item.id} className="h-full border-black/5 bg-white shadow-xs">
              <CardContent className="flex h-full flex-col gap-2 p-4 sm:p-5">
                <Badge variant="sample" className="w-fit text-[11px]">
                  {localize(item.tag, language)}
                </Badge>
                <h3 className="text-base font-extrabold text-[#0F172A]">
                  {localize(item.title, language)}
                </h3>
                <p className="text-sm leading-relaxed text-[#475569]">
                  {localize(item.desc, language)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-[#F3D5E0] bg-[#FDF2F5] p-5 sm:p-7">
        <h2 className="flex items-center gap-2 text-xl font-extrabold text-[#7D194A]">
          <HandHeart className="h-5 w-5" aria-hidden="true" />
          <span>{localize(data.shgTitle, language)}</span>
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {data.shgItems.map((item) => (
            <Card key={item.id} className="h-full border-black/5 bg-white shadow-xs">
              <CardContent className="flex h-full flex-col gap-2 p-4 sm:p-5">
                <h3 className="text-base font-extrabold text-[#7D194A]">
                  {localize(item.title, language)}
                </h3>
                <p className="text-sm leading-relaxed text-[#475569]">
                  {localize(item.desc, language)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
