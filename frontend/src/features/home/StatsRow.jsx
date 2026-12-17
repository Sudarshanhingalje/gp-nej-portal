import { BookOpen, Home, Map, Users } from 'lucide-react';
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

export function StatsRow() {
  const { t } = useTranslation('home');
  const language = useUiStore((s) => s.language);
  const location = useLocation();
  const stats = [
    { id: 'population', icon: Users, start: 1000, value: CENSUS_2011.totalPopulation, label: t('statPopulation'), color: 'var(--color-stat-population, #14213d)' },
    { id: 'households', icon: Home, start: 200, value: CENSUS_2011.households, label: t('statHouseholds'), color: 'var(--color-stat-households, #1f7a4d)' },
    { id: 'sexRatio', icon: Users, start: 200, value: CENSUS_2011.sexRatio, label: t('statSexRatio'), color: 'var(--color-stat-sex-ratio, #4338ca)' },
    { id: 'literacy', icon: BookOpen, start: 10, value: CENSUS_2011.literacyRate, label: t('statLiteracy'), color: 'var(--color-stat-literacy, #c45f00)', percent: true, progress: CENSUS_2011.literacyRate },
    { id: 'area', icon: Map, start: 200, value: CENSUS_2011.areaHectares, label: t('statArea'), color: 'var(--color-stat-area, #246b8e)' },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5 lg:gap-5">
      {stats.map(({ id, icon, start, value, label, color, percent, progress }) => {
        return (
          <Card key={id} data-stat={id} className="overflow-hidden rounded-[1.5rem] border border-white/90 border-t-4 bg-white/90 shadow-[0_18px_40px_-14px_rgba(13,23,48,.35)] backdrop-blur-xl transition-transform duration-200 hover:-translate-y-1" style={{ '--stat-color': color, '--stat-digit-text': id === 'literacy' ? 'var(--color-text, #1c2430)' : '#fff', borderTopColor: color, borderRadius: '1.5rem' }}>
            <CardContent className="flex h-full min-h-[98px] items-center justify-between gap-2 p-3 sm:min-h-[116px] sm:gap-3 sm:p-5">
              <div className="min-w-0 flex-1">
                <div className="text-xs leading-snug font-semibold text-[#5b6272] sm:text-sm">{label}</div>
                <div className="mt-2"><CountUpValue key={`${id}-${location.key}`} start={start} end={value} language={language} label={label} percent={percent} /></div>
                {progress !== undefined && <div className="stat-flip-progress" aria-hidden="true"><i data-visible="true" style={{ '--progress': `${progress}%` }} /></div>}
              </div>
              <div className="hidden h-11 w-11 shrink-0 place-items-center rounded-xl sm:grid sm:h-[54px] sm:w-[54px]" style={{ color, backgroundColor: `color-mix(in srgb, ${color} 12%, white)` }}>
                {createElement(icon, { className: 'h-6 w-6 sm:h-7 sm:w-7', 'aria-hidden': true })}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
