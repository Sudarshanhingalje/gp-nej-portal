import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import { sanitizeText } from '../../lib/sanitize';
import { usePortalStore } from '../../stores/portalStore';
import { Button } from '../../components/ui/button';
import { Input, Select, Textarea } from '../../components/ui/input';
import { Card, CardContent } from '../../components/ui/card';
import { complaintSchema } from './complaintSchema';

export function ComplaintForm() {
  const { t } = useTranslation(['contact', 'services']);
  const addComplaint = usePortalStore((s) => s.addComplaint);
  const [submittedRef, setSubmittedRef] = useState('');
  const [attachmentName, setAttachmentName] = useState('');

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(complaintSchema),
    defaultValues: { fullName: '', phone: '', email: '', category: 'water', ward: '1', location: '', details: '' },
  });

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      setAttachmentName('');
      return;
    }
    if (file.size <= 2 * 1024 * 1024) {
      setAttachmentName(sanitizeText(file.name));
    }
  };

  const onSubmit = (data) => {
    const refId = `NEJ-CMP-${String(Date.now()).slice(-4)}`;
    addComplaint({
      id: refId,
      date: new Date().toISOString().slice(0, 10),
      category: data.category,
      ward: data.ward,
      status: 'received',
      // Personal contact info intentionally excluded from public state view
      summary: sanitizeText(data.details).slice(0, 80),
    });
    setSubmittedRef(refId);
    setAttachmentName('');
    reset();
  };

  return (
    <Card className="service-panel rounded-2xl shadow-sm">
      <CardContent className="space-y-5 p-5 sm:p-7">
        <p className="service-notice rounded-2xl border border-[var(--color-gold)]/50 bg-[var(--color-surface-muted)] px-4 py-3 text-sm">
          {t('services:complaintNotice')}
        </p>

        {submittedRef ? (
          <div role="status" aria-live="polite" className="rounded border border-[var(--color-success)] bg-[#ECFDF5] p-4 text-sm font-semibold text-[#065F46]">
            {t('contact:complaintSuccess', { ref: submittedRef })}
          </div>
        ) : null}

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="c-name" className="mb-1 block text-sm font-semibold">{t('contact:formName')} *</label>
              <Input id="c-name" {...register('fullName')} aria-invalid={Boolean(errors.fullName)} />
              {errors.fullName ? <p role="alert" className="mt-1 text-xs font-semibold text-[var(--color-danger)]">{t(errors.fullName.message)}</p> : null}
            </div>
            <div>
              <label htmlFor="c-phone" className="mb-1 block text-sm font-semibold">{t('contact:formPhone')} *</label>
              <Input id="c-phone" type="tel" inputMode="numeric" maxLength={10} {...register('phone')} aria-invalid={Boolean(errors.phone)} />
              {errors.phone ? <p role="alert" className="mt-1 text-xs font-semibold text-[var(--color-danger)]">{t(errors.phone.message)}</p> : null}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label htmlFor="c-email" className="mb-1 block text-sm font-semibold">{t('contact:formEmail')}</label>
              <Input id="c-email" type="email" {...register('email')} aria-invalid={Boolean(errors.email)} />
              {errors.email ? <p role="alert" className="mt-1 text-xs font-semibold text-[var(--color-danger)]">{t(errors.email.message)}</p> : null}
            </div>
            <div>
              <label htmlFor="c-category" className="mb-1 block text-sm font-semibold">{t('contact:formCategory')} *</label>
              <Select id="c-category" {...register('category')}>
                <option value="water">{t('contact:catWater')}</option>
                <option value="sanitation">{t('contact:catSanitation')}</option>
                <option value="roads">{t('contact:catRoads')}</option>
                <option value="drain">{t('contact:catDrain')}</option>
                <option value="streetlight">{t('contact:catStreetlight')}</option>
                <option value="public">{t('contact:catPublic')}</option>
                <option value="tax">{t('contact:catTax')}</option>
                <option value="cert">{t('contact:catCert')}</option>
                <option value="schemes">{t('contact:catSchemes')}</option>
                <option value="other">{t('contact:catOther')}</option>
              </Select>
            </div>
            <div>
              <label htmlFor="c-ward" className="mb-1 block text-sm font-semibold">{t('contact:formWard')} *</label>
              <Select id="c-ward" {...register('ward')}>
                {['1', '2', '3', '4', '5', '6'].map((w) => <option key={w} value={w}>{w}</option>)}
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="c-location" className="mb-1 block text-sm font-semibold">{t('contact:formLocation')}</label>
              <Input id="c-location" {...register('location')} />
            </div>
            <div>
              <label htmlFor="c-file" className="mb-1 block text-sm font-semibold">{t('contact:formAttachment')}</label>
              <Input id="c-file" type="file" accept="image/png,image/jpeg,application/pdf" onChange={handleFileChange} />
              {attachmentName ? <p className="mt-1 text-xs text-[var(--color-text-muted)]">{attachmentName}</p> : null}
            </div>
          </div>

          <div>
            <label htmlFor="c-details" className="mb-1 block text-sm font-semibold">{t('contact:formDetails')} *</label>
            <Textarea id="c-details" rows={4} {...register('details')} aria-invalid={Boolean(errors.details)} />
            {errors.details ? <p role="alert" className="mt-1 text-xs font-semibold text-[var(--color-danger)]">{t(errors.details.message)}</p> : null}
          </div>

          <Button type="submit">{t('contact:submitComplaint')}</Button>
        </form>
      </CardContent>
    </Card>
  );
}
