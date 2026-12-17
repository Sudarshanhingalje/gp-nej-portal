import { ExternalLink, FileCheck2 } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CERTIFICATES_DATA } from '../../data/certificates';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Card, CardContent } from '../../components/ui/card';

export function CertificateDetail() {
  const { type } = useParams();
  const { t } = useTranslation(['services', 'nav']);
  const language = useUiStore((s) => s.language);

  const cert = CERTIFICATES_DATA.find((c) => c.id === type) || CERTIFICATES_DATA[0];

  return (
    <div className="service-detail-layout space-y-6">
      <div className="service-tabs flex flex-wrap gap-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3">
        {CERTIFICATES_DATA.map((item) => (
          <Link
            key={item.id}
            to={`/services/certificates/${item.id}`}
            className={`inline-flex min-h-[44px] items-center rounded-xl border px-4 py-2 text-sm font-semibold no-underline transition-colors ${
              item.id === cert.id
                ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white'
                : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--color-surface-muted)]'
            }`}
          >
            {localize(item.title, language)}
          </Link>
        ))}
      </div>

      <Card className="service-panel overflow-hidden rounded-2xl border-[var(--color-border)] shadow-sm">
        <CardContent className="space-y-6 p-5 sm:p-7">
          <div className="flex items-center gap-2 text-xl font-bold text-[var(--color-primary)]">
            <FileCheck2 className="h-6 w-6 text-[var(--color-gold)]" aria-hidden="true" />
            <h2>{localize(cert.title, language)}</h2>
          </div>

          <div className="service-info-card rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-4 sm:p-5">
            <div className="text-xs font-bold uppercase text-[var(--color-text-muted)]">
              {t('services:certAuthority')}
            </div>
            <div className="mt-0.5 font-bold text-[var(--color-primary)]">
              {localize(cert.authority, language)}
            </div>
          </div>

          <dl className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="service-info-card rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
              <dt className="text-sm font-bold text-[var(--color-primary)]">{t('services:certEligibility')}</dt>
              <dd className="m-0 mt-1 text-sm text-[var(--color-text)]">{localize(cert.eligibility, language)}</dd>
            </div>
            <div className="service-info-card rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
              <dt className="text-sm font-bold text-[var(--color-primary)]">{t('services:certDocs')}</dt>
              <dd className="m-0 mt-1 text-sm text-[var(--color-text)]">{localize(cert.documents, language)}</dd>
            </div>
            <div className="service-info-card rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
              <dt className="text-sm font-bold text-[var(--color-primary)]">{t('services:certProcess')}</dt>
              <dd className="m-0 mt-1 text-sm text-[var(--color-text)]">{localize(cert.process, language)}</dd>
            </div>
            <div className="service-info-card rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
              <dt className="text-sm font-bold text-[var(--color-primary)]">{t('services:certFee')}</dt>
              <dd className="m-0 mt-1 text-sm text-[var(--color-text)]">{localize(cert.fee, language)}</dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-3 pt-2">
            {cert.portalUrl ? <a
              href={cert.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-sm font-bold text-white no-underline shadow-sm transition-colors hover:bg-[var(--color-primary-hover)]"
            >
              <span>{t('services:certPortalLink')}</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a> : <Link to="/contact" className="inline-flex min-h-[46px] items-center rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-sm font-bold text-white no-underline">{t('nav:contact')}</Link>}
            <Link
              to="/services/forms"
              className="inline-flex min-h-[46px] items-center rounded-xl border border-[var(--color-border)] px-5 py-2.5 text-sm font-bold text-[var(--color-primary)] no-underline transition-colors hover:bg-[var(--color-surface-muted)]"
            >
              {t('nav:forms')}
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

