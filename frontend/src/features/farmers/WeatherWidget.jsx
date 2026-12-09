import { CloudSun, Droplets, Thermometer, Wind } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { formatDate, formatNumber } from '../../lib/format';
import { useUiStore } from '../../stores/uiStore';
import { Card, CardContent } from '../../components/ui/card';
import { useWeather } from './useWeather';

export function WeatherWidget() {
  const { t } = useTranslation('farmers');
  const language = useUiStore((s) => s.language);
  const { data, isLoading, isError } = useWeather();

  const current = data?.current;
  const daily = data?.daily;

  return (
    <Card className="border-t-4 border-t-[var(--color-success)]">
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CloudSun className="h-6 w-6 text-[var(--color-gold)]" aria-hidden="true" />
            <h3 className="text-lg font-bold text-[var(--color-primary)]">{t('weatherTitle')}</h3>
          </div>
          <span className="text-xs text-[var(--color-text-muted)]">{t('weatherSource')}</span>
        </div>

        {isLoading ? (
          <p className="text-sm text-[var(--color-text-muted)]">...</p>
        ) : isError || !current ? (
          <div className="rounded bg-[var(--color-surface-muted)] p-3 text-sm text-[var(--color-text-muted)]">
            {t('weatherFallback')}{' '}
            <a
              href="https://mausam.imd.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--color-primary)] underline"
            >
              IMD
            </a>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="flex items-center gap-2 rounded bg-[var(--color-surface-muted)] p-3">
                <Thermometer className="h-5 w-5 text-[var(--color-danger)]" aria-hidden="true" />
                <div>
                  <div className="text-xs text-[var(--color-text-muted)]">{t('tempLabel')}</div>
                  <div className="text-lg font-bold">
                    {formatNumber(current.temperature_2m, language)}°C
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded bg-[var(--color-surface-muted)] p-3">
                <Droplets className="h-5 w-5 text-[var(--color-primary)]" aria-hidden="true" />
                <div>
                  <div className="text-xs text-[var(--color-text-muted)]">{t('humidityLabel')}</div>
                  <div className="text-lg font-bold">
                    {formatNumber(current.relative_humidity_2m, language)}%
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded bg-[var(--color-surface-muted)] p-3">
                <Wind className="h-5 w-5 text-[var(--color-success)]" aria-hidden="true" />
                <div>
                  <div className="text-xs text-[var(--color-text-muted)]">{t('windLabel')}</div>
                  <div className="text-lg font-bold">
                    {formatNumber(current.wind_speed_10m, language)} km/h
                  </div>
                </div>
              </div>
            </div>

            {daily?.time ? (
              <div>
                <h4 className="mb-2 text-sm font-bold text-[var(--color-primary)]">
                  {t('forecastTitle')}
                </h4>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
                  {daily.time.slice(0, 7).map((day, idx) => (
                    <div
                      key={day}
                      className="rounded border border-[var(--color-border)] p-2 text-center text-xs"
                    >
                      <div className="font-semibold">{formatDate(day, language)}</div>
                      <div className="mt-1 font-bold text-[var(--color-primary)]">
                        {formatNumber(daily.temperature_2m_min[idx], language)}° /{' '}
                        {formatNumber(daily.temperature_2m_max[idx], language)}°
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </>
        )}
      </CardContent>
    </Card>
  );
}
