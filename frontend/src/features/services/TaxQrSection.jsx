import { useState } from 'react';
import { Phone, QrCode, ShieldAlert } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { MEDIA_MANIFEST } from '../../config/mediaManifest';
import { usePortalStore } from '../../stores/portalStore';
import { useUiStore } from '../../stores/uiStore';
import { OFFICE_INFO } from '../../data/committees';
import { Badge } from '../../components/ui/badge';
import { Card, CardContent } from '../../components/ui/card';

function SampleQrSvg({ label }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className="h-48 w-48 rounded-2xl border border-[var(--color-border)] bg-white p-3 text-[#012348] shadow-sm"
      role="img"
      aria-label={label}
    >
      <rect x="8" y="8" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="6" />
      <rect x="18" y="18" width="12" height="12" fill="currentColor" />
      <rect x="80" y="8" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="6" />
      <rect x="90" y="18" width="12" height="12" fill="currentColor" />
      <rect x="8" y="80" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="6" />
      <rect x="18" y="90" width="12" height="12" fill="currentColor" />
      <path d="M52 14h16v12H52zm-4 24h24v12H48zm8 20h32v12H56zm-4 24h18v12H52zm28-4h24v28H80z" fill="currentColor" />
    </svg>
  );
}

function QrCard({ title, instruction, qrDataUrl, fallbackSrc, demoBadge, receiptNotice, officePhone, phoneLabel, phonePlaceholder }) {
  const [imgFailed, setImgFailed] = useState(false);
  const src = qrDataUrl || (!imgFailed ? fallbackSrc : null);

  return (
    <Card className="service-tile h-full rounded-2xl transition-shadow hover:shadow-md">
      <CardContent className="flex min-h-[26rem] flex-col items-center gap-4 p-6 text-center sm:p-7">
        <div className="flex items-center gap-2 text-lg font-bold text-[var(--color-primary)]">
          <QrCode className="h-5 w-5 text-[var(--color-gold)]" aria-hidden="true" />
          <h3>{title}</h3>
        </div>
        <p className="font-semibold text-[var(--color-text)]">{instruction}</p>
        {src ? (
          <>
            <img
              src={src}
              alt={title}
              width={176}
              height={176}
              onError={() => setImgFailed(true)}
              className="h-48 w-48 rounded-2xl border border-[var(--color-border)] bg-white object-contain p-3 shadow-sm"
            />
            {!qrDataUrl ? <Badge variant="sample">{demoBadge}</Badge> : null}
          </>
        ) : (
          <>
            <SampleQrSvg label={title} />
            <Badge variant="sample">{demoBadge}</Badge>
          </>
        )}
        <p className="mb-0 rounded bg-[var(--color-surface-muted)] px-3 py-2 text-xs leading-5 font-semibold text-[var(--color-primary)]">{receiptNotice}</p>
        <p className="mb-0 flex items-center gap-1.5 rounded bg-[var(--color-surface-muted)] px-3 py-2 text-xs leading-5 font-semibold text-[var(--color-primary)]">
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{phoneLabel}: {officePhone ? <a href={'tel:' + officePhone.replace(/[^\d+]/g, '')} className="underline">{officePhone}</a> : phonePlaceholder}</span>
        </p>
      </CardContent>
    </Card>
  );
}

export function TaxQrSection() {
  const { t } = useTranslation(['services', 'officials']);
  const qrConfig = usePortalStore((s) => s.qrConfig);
  const isEn = useUiStore((s) => s.language) === 'en';
  const steps = isEn
    ? ['1. Scan QR & Pay', '2. Save Payment Screenshot', '3. Collect Official Receipt at GP Office']
    : ['१. QR स्कॅन करून भरणा करा', '२. पेमेंट स्क्रीनशॉट जतन ठेवा', '३. ग्रामपंचायत कार्यालयातून पावती घ्या'];

  return (
    <div id="tax" className="service-detail-layout space-y-6">
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {steps.map((step) => (
          <div key={step} className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-2.5 text-xs font-extrabold text-[#012348] sm:text-sm">
            {step}
          </div>
        ))}
      </div>
      <div className="service-notice rounded-2xl border border-[var(--color-danger)]/30 bg-[var(--color-surface)] p-4 shadow-sm sm:p-5">
        <div className="flex items-start gap-2.5 text-sm font-semibold text-[var(--color-text)]">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-danger)]" aria-hidden="true" />
          <p className="m-0">{t('services:qrDisclaimer')}</p>
        </div>
      </div>

      {qrConfig.mode === 'single' ? (
        <div className="mx-auto max-w-md">
          <QrCard
            title={t('services:cardTaxTitle')}
            instruction={`${t('services:qrPropertyInstruction')} / ${t('services:qrWaterInstruction')}`}
            qrDataUrl={qrConfig.propertyQrDataUrl}
            fallbackSrc={MEDIA_MANIFEST.qr.property.src}
            demoBadge={t('services:qrDemoBadge')}
            receiptNotice={t('services:qrReceiptNotice')} officePhone={OFFICE_INFO.phoneNumber} phoneLabel={t('services:officePhoneLabel')} phonePlaceholder={t('officials:phonePlaceholder')}
          />
        </div>
      ) : (
        <div className="service-grid grid grid-cols-1 gap-5 md:grid-cols-2">
          <QrCard
            title={t('services:qrPropertyInstruction')}
            instruction={t('services:qrPropertyInstruction')}
            qrDataUrl={qrConfig.propertyQrDataUrl}
            fallbackSrc={MEDIA_MANIFEST.qr.property.src}
            demoBadge={t('services:qrDemoBadge')}
            receiptNotice={t('services:qrReceiptNotice')} officePhone={OFFICE_INFO.phoneNumber} phoneLabel={t('services:officePhoneLabel')} phonePlaceholder={t('officials:phonePlaceholder')}
          />
          <QrCard
            title={t('services:qrWaterInstruction')}
            instruction={t('services:qrWaterInstruction')}
            qrDataUrl={qrConfig.waterQrDataUrl}
            fallbackSrc={MEDIA_MANIFEST.qr.water.src}
            demoBadge={t('services:qrDemoBadge')}
            receiptNotice={t('services:qrReceiptNotice')} officePhone={OFFICE_INFO.phoneNumber} phoneLabel={t('services:officePhoneLabel')} phonePlaceholder={t('officials:phonePlaceholder')}
          />
        </div>
      )}

      <Card className="service-info-card rounded-2xl">
        <CardContent className="space-y-3 p-5 sm:p-6">
          <h3 className="text-lg font-bold text-[var(--color-primary)]">
            {t('services:taxRulesTitle')}
          </h3>
          <p className="text-sm text-[var(--color-text-muted)]">{t('services:taxRulesDesc')}</p>
        </CardContent>
      </Card>
    </div>
  );
}
