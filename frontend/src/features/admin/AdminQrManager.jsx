import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { usePortalStore } from '../../stores/portalStore';
import { Card, CardContent } from '../../components/ui/card';
import { Input, Select } from '../../components/ui/input';

function readQrFile(file, onLoad) {
  if (!file || file.size > 1024 * 1024) return;
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string' && reader.result.startsWith('data:image/')) {
      onLoad(reader.result);
    }
  };
  reader.readAsDataURL(file);
}

export function AdminQrManager() {
  const { t } = useTranslation(['admin', 'services']);
  const qrConfig = usePortalStore((s) => s.qrConfig);
  const updateQrConfig = usePortalStore((s) => s.updateQrConfig);

  return (
    <Card>
      <CardContent className="space-y-4">
        <h2 className="text-lg font-bold text-[var(--color-primary)]">{t('admin:qrUploadTitle')}</h2>

        <div>
          <label htmlFor="qr-mode" className="mb-1 block text-sm font-semibold">
            {t('admin:qrModeLabel')}
          </label>
          <Select
            id="qr-mode"
            value={qrConfig.mode}
            onChange={(e) => updateQrConfig({ mode: e.target.value })}
            className="max-w-md"
          >
            <option value="separate">{t('admin:qrModeSeparate')}</option>
            <option value="single">{t('admin:qrModeSingle')}</option>
          </Select>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="qr-prop" className="mb-1 block text-sm font-semibold">
              {t('admin:qrPropertyUpload')}
            </label>
            <Input
              id="qr-prop"
              type="file"
              accept="image/png,image/jpeg,image/svg+xml"
              onChange={(e) =>
                readQrFile(e.target.files?.[0], (url) => updateQrConfig({ propertyQrDataUrl: url }))
              }
            />
          </div>

          {qrConfig.mode === 'separate' ? (
            <div>
              <label htmlFor="qr-water" className="mb-1 block text-sm font-semibold">
                {t('admin:qrWaterUpload')}
              </label>
              <Input
                id="qr-water"
                type="file"
                accept="image/png,image/jpeg,image/svg+xml"
                onChange={(e) =>
                  readQrFile(e.target.files?.[0], (url) => updateQrConfig({ waterQrDataUrl: url }))
                }
              />
            </div>
          ) : null}
        </div>

        <Link to="/services/tax" className="inline-block text-sm font-semibold text-[var(--color-primary)] underline">
          {t('services:qrSectionTitle')} →
        </Link>
      </CardContent>
    </Card>
  );
}
