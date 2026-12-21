import { BookOpen, Home, Map, Scale, Users } from 'lucide-react';
import { createElement, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CENSUS_2011 } from '../../data/census';
import { formatNumber, formatPercent } from '../../lib/format';
import { useUiStore } from '../../stores/uiStore';
import { Card, CardContent } from '../../components/ui/card';
import './StatsRow.css';

const DIGIT_LOCALES = { mr: 'mr-IN-u-nu-deva', hi: 'hi-IN-u-nu-deva', en: 'en-IN' };

function FlipNumber({ value, language, label, visible }) {
  const locale = DIGIT_LOCALES[language] || DIGIT_LOCALES.mr;
  const digits = Array.from({ length: 10 }, (_, digit) =>
    new Intl.NumberFormat(locale, { useGrouping: false }).format(digit),
  );
  const characters = Array.from(value);

  return (
    <span className="stat-flip-value" role="img" aria-label={`${label}: ${value}`}>
      {characters.map((character, position) => {
        const digitIndex = digits.indexOf(character);
        if (digitIndex < 0) return <span className="stat-flip-symbol" key={`${position}-${character}`}>{character}</span>;
        return (
          <span aria-hidden="true" className="stat-flip-digit" key={position}>
            <span className="stat-flip-track" data-visible={visible} style={{ '--digit-index': digitIndex, '--digit-delay': `${position * 110}ms` }}>
              {digits.map((digit) => <span key={digit}>{digit}</span>)}
            </span>
          </span>
        );
      })}
    </span>
  );
}

function CountUpValue({ start, end, language, label, percent = false }) {
  const [value, setValue] = useState(start);
  useEffect(() => {
    let frame = 0;
    let startedAt;
    let lastUpdate = 0;
    const duration = 2200;
    const animate = (now) => {
      if (startedAt === undefined) startedAt = now;
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - ((1 - progress) ** 3);
      if (now - lastUpdate >= 45 || progress === 1) {
        setValue(progress === 1 ? end : Math.round((start + ((end - start) * eased)) * 10) / 10);
        lastUpdate = now;
      }
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [end, start]);

  const formatted = percent ? `${formatPercent(value, language, 1)}%` : formatNumber(value, language);
  return <FlipNumber value={formatted} language={language} label={label} visible />;
}

function LiteracyRing({ progress, children }) {
  const r = 34;
  const c = 2 * Math.PI * r;
  const offset = c - (c * Math.min(Math.max(progress, 0), 100)) / 100;
  return (
    <div className="stat-donut relative mx-auto mt-1 flex h-[86px] w-[86px] items-center justify-center">
      <svg viewBox="0 0 84 84" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="42" cy="42" r={r} fill="none" stroke="#E0F2FE" strokeWidth="7" />
        <circle
          cx="42"
          cy="42"
          r={r}
          fill="none"
          stroke="#0E7490"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}

export function StatsRow() {
  const { t } = useTranslation('home');
  const language = useUiStore((s) => s.language);
  const location = useLocation();
  const isEn = language === 'en';
  const sexRatioPct = Math.min(Math.round((CENSUS_2011.sexRatio / 1000) * 100), 100);

  const stats = [
    { id: 'population', icon: Users, start: 1000, value: CENSUS_2011.totalPopulation, label: t('statPopulation'), sub: isEn ? '(2011)' : '(२०११)', featured: true },
    { id: 'households', icon: Home, start: 200, value: CENSUS_2011.households, label: t('statHouseholds') },
    { id: 'sexRatio', icon: Scale, start: 200, value: CENSUS_2011.sexRatio, label: t('statSexRatio'), sub: isEn ? 'Females / 1,000 Males' : 'महिला / १,००० पुरुष', progress: sexRatioPct },
    { id: 'literacy', icon: BookOpen, start: 10, value: CENSUS_2011.literacyRate, label: t('statLiteracy'), percent: true, ring: CENSUS_2011.literacyRate },
    { id: 'area', icon: Map, start: 200, value: CENSUS_2011.areaHectares, label: t('statArea'), unit: isEn ? 'Hectares' : 'हेक्टर' },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5 lg:gap-5">
      {stats.map(({ id, icon, start, value, label, sub, featured, percent, progress, ring, unit }) => {
        const numberEl = <CountUpValue key={`${id}-${location.key}`} start={start} end={value} language={language} label={label} percent={percent} />;
        return (
          <Card
            key={id}
            data-stat={id}
            className={`overflow-hidden rounded-2xl border transition-transform duration-200 hover:-translate-y-1 ${
              featured
                ? 'col-span-2 border-[#012348] bg-gradient-to-br from-[#012348] to-[#0F3A70] text-white shadow-[0_18px_40px_-14px_rgba(1,35,72,0.45)] lg:col-span-1'
                : 'border-[#CBE9F2] bg-[#EEF8FB] text-[#012348] shadow-[0_14px_32px_-16px_rgba(14,116,144,0.2)]'
            }`}
            style={{
              backgroundColor: featured ? '#012348' : '#EEF8FB',
              borderColor: featured ? '#012348' : '#CBE9F2',
              '--stat-color': featured ? '#FFFFFF' : '#012348',
              '--stat-text': featured ? '#FFFFFF' : '#012348',
              '--stat-digit-bg': featured ? 'rgba(255, 255, 255, 0.14)' : 'transparent',
              '--stat-digit-text': featured ? '#FFFFFF' : '#012348',
            }}
          >
            <CardContent className="flex h-full min-h-[124px] flex-col justify-between p-4 sm:min-h-[146px] sm:p-5">
              <div className="flex items-start gap-2.5">
                <div
                  className={`grid shrink-0 place-items-center rounded-xl ${
                    featured ? 'h-10 w-10 bg-white/15 text-white' : 'h-7 w-7 bg-[#E0F2FE] text-[#0E7490]'
                  }`}
                >
                  {createElement(icon, { className: featured ? 'h-5 w-5' : 'h-4 w-4', 'aria-hidden': true })}
                </div>
                <div className="min-w-0">
                  <div className={`text-xs leading-snug font-bold sm:text-sm ${featured ? 'text-white' : 'text-[#012348]'}`}>
                    {label}
                  </div>
                  {sub ? (
                    <div className={`text-[11px] leading-tight ${featured ? 'text-white/80' : 'text-[#64748B]'}`}>
                      {sub}
                    </div>
                  ) : null}
                </div>
              </div>

              {featured ? <div className="my-2 h-0.5 w-8 rounded-full bg-[#F59E0B]" aria-hidden="true" /> : null}

              {ring !== undefined ? (
                <LiteracyRing progress={ring}>{numberEl}</LiteracyRing>
              ) : (
                <div className="mt-2">
                  <div className="flex items-baseline gap-1.5">
                    {numberEl}
                    {unit ? <span className="text-xs font-semibold text-[#64748B]">{unit}</span> : null}
                  </div>
                  {progress !== undefined ? (
                    <div className="stat-flip-progress" aria-hidden="true">
                      <i data-visible="true" style={{ '--progress': `${progress}%`, backgroundColor: '#0E7490' }} />
                    </div>
                  ) : null}
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
