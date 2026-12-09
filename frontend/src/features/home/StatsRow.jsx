import { BookOpen, Home, Map, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CENSUS_2011 } from '../../data/census';
import { formatNumber, formatPercent } from '../../lib/format';
import { useUiStore } from '../../stores/uiStore';
import { StatCard } from '../../components/common/StatCard';

export function StatsRow() {
  const { t } = useTranslation('home');
  const language = useUiStore((s) => s.language);

  const stats = [
    {
      icon: Users,
      value: formatNumber(CENSUS_2011.totalPopulation, language),
      label: t('statPopulation'),
      accent: 'navy',
    },
    {
      icon: Home,
      value: formatNumber(CENSUS_2011.households, language),
      label: t('statHouseholds'),
      accent: 'emerald',
    },
    {
      icon: BookOpen,
      value: `${formatPercent(CENSUS_2011.literacyRate, language, 1)}%`,
      label: t('statLiteracy'),
      accent: 'amber',
    },
    {
      icon: Map,
      value: formatNumber(CENSUS_2011.areaHectares, language),
      label: t('statArea'),
      accent: 'indigo',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <StatCard
          key={stat.label}
          icon={stat.icon}
          value={stat.value}
          label={stat.label}
          accent={stat.accent}
        />
      ))}
    </div>
  );
}
