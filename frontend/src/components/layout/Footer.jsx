import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CONTACTS_CONFIG } from '../../config/contacts.config';
import { MEDIA_MANIFEST } from '../../config/mediaManifest';
import { OFFICE_INFO } from '../../data/committees';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Dialog, DialogContent } from '../ui/dialog';

const SOCIAL_LINKS = [
  {
    name: 'WhatsApp',
    label: { mr: 'व्हॉट्सअॅप चॅनेल', en: 'WhatsApp Channel' },
    href: CONTACTS_CONFIG.socialLinks.whatsapp,
    bg: 'bg-[#25D366] hover:bg-[#1EBE57]',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.08c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.73-.64-3.04-1.31-5.02-4.38-5.17-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.52.25.6.86 2.09.94 2.24.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.45.54-.15.15-.31.31-.13.62.18.31.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.49 1.53.31.15.49.13.67-.08.18-.21.77-.9.98-1.21.21-.31.41-.26.69-.15.28.1 1.79.84 2.1.99.31.15.51.23.59.36.08.13.08.76-.16 1.44z" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    label: { mr: 'फेसबुक पेज', en: 'Facebook Page' },
    href: CONTACTS_CONFIG.socialLinks.facebook,
    bg: 'bg-[#1877F2] hover:bg-[#1464D0]',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H8v3h2.3v8h3.2z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    label: { mr: 'इंस्टाग्राम पेज', en: 'Instagram Page' },
    href: CONTACTS_CONFIG.socialLinks.instagram,
    bg: 'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:opacity-90',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
      </svg>
    ),
  },
];

export function Footer() {
  const { t } = useTranslation(['common', 'nav', 'a11y']);
  const [policyModal, setPolicyModal] = useState(null);
  const [visitorCount, setVisitorCount] = useState(1);
  const language = useUiStore((s) => s.language);
  const fontSize = useUiStore((s) => s.fontSize);
  const setFontSize = useUiStore((s) => s.setFontSize);

  useEffect(() => {
    try {
      const stored = Number(window.localStorage.getItem('gpnej_visitor_count') || '0');
      const next = (Number.isFinite(stored) && stored >= 0 ? stored : 0) + 1;
      window.localStorage.setItem('gpnej_visitor_count', String(next));
      setVisitorCount(next);
    } catch {
      setVisitorCount(1);
    }
  }, []);

  return (
    <footer className="relative overflow-hidden border-t-4 border-[var(--color-gold)] bg-[var(--color-primary)] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-bottom bg-no-repeat opacity-55 mix-blend-screen sm:bg-[length:100%_auto] lg:bg-cover"
        style={{ backgroundImage: `url(${MEDIA_MANIFEST.footer.background})` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--color-primary)]/80 via-[var(--color-primary)]/35 to-transparent"
      />
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-2 gap-x-4 gap-y-6 px-3 py-6 sm:px-6 sm:py-8 md:grid-cols-4 md:gap-8 md:py-10 lg:px-10">
        <div className="col-span-2 md:col-span-1">
          <h2 className="text-lg font-bold text-[var(--color-focus)]">{t('common:addressTitle')}</h2>
          <p className="mt-2 text-sm font-semibold text-white">{t('common:gpName')}</p>
          <p className="text-sm text-white/85">{t('common:gpAddress')}</p>
          <p className="mt-1 text-xs text-white/80">{localize(CONTACTS_CONFIG.office.hours, language)}</p>
          <p className="mt-1 text-xs text-white/80">{CONTACTS_CONFIG.office.email || OFFICE_INFO.emailPlaceholder}</p>
          <p className="mt-2 text-xs text-white/80">{t('common:censusCodeFooter')}</p>
          <p className="mt-1 text-xs text-white/80">{t('common:lastUpdated')}</p>
        </div>

        <div>
          <h2 className="text-lg font-bold text-[var(--color-focus)]">{t('common:usefulLinks')}</h2>
          <ul className="mt-2 list-none space-y-1.5 p-0 text-sm">
            <li><Link to="/services" className="text-white/90 hover:text-[var(--color-focus)]">{t('nav:servicesGroup')}</Link></li>
            <li><Link to="/services/tax" className="text-white/90 hover:text-[var(--color-focus)]">{t('nav:taxes')}</Link></li>
            <li><Link to="/notices" className="text-white/90 hover:text-[var(--color-focus)]">{t('nav:notices')}</Link></li>
            <li><Link to="/schemes" className="text-white/90 hover:text-[var(--color-focus)]">{t('nav:schemes')}</Link></li>
            <li><Link to="/library" className="text-white/90 hover:text-[var(--color-focus)]">{t('nav:library')}</Link></li>
            <li><Link to="/farmers" className="text-white/90 hover:text-[var(--color-focus)]">{t('nav:farmers')}</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-bold text-[var(--color-focus)]">{t('common:policies')}</h2>
          <div className="mt-2 flex flex-col items-start gap-1.5">
            <button type="button" onClick={() => setPolicyModal('privacy')} className="cursor-pointer text-left text-sm text-white/90 underline hover:text-[var(--color-focus)]">
              {t('common:privacyPolicy')}
            </button>
            <button type="button" onClick={() => setPolicyModal('terms')} className="cursor-pointer text-left text-sm text-white/90 underline hover:text-[var(--color-focus)]">
              {t('common:termsTitle')}
            </button>
            <button type="button" onClick={() => setPolicyModal('a11y')} className="cursor-pointer text-left text-sm text-white/90 underline hover:text-[var(--color-focus)]">
              {t('common:accessibilityStatement')}
            </button>
            <button type="button" onClick={() => setPolicyModal('cookies')} className="cursor-pointer text-left text-sm text-white/90 underline hover:text-[var(--color-focus)]">
              {language === 'en' ? 'Cookies & Storage Notice' : 'कुकीज व स्टोरेज धोरण'}
            </button>
            <Link to="/admin/login" className="text-sm text-[var(--color-focus)] underline">
              {t('nav:adminLogin')}
            </Link>
            <Link to="/maintenance" className="text-xs text-white/75 underline">
              {t('nav:aboutOverview')} / GIGW 3.0
            </Link>
          </div>
        </div>

        <div className="col-span-2 md:col-span-1">
          <h2 className="text-lg font-bold text-[var(--color-focus)]">
            {language === 'en' ? 'Social Media & Accessibility' : 'सोशल मीडिया व सुविधा'}
          </h2>
          <p className="mt-1.5 text-xs text-white/85">
            {language === 'en'
              ? 'Follow the official social media pages of Gram Panchayat Nej:'
              : 'ग्रामपंचायत नेजच्या अधिकृत सोशल मीडिया पेजेसला फॉलो करा:'}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {SOCIAL_LINKS.map((item) => {
              const itemLabel = localize(item.label, language);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={itemLabel}
                  title={itemLabel}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-white no-underline shadow-xs transition-all ${item.bg}`}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </a>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            {['sm', 'md', 'lg'].map((sz, i) => (
              <button
                key={sz}
                type="button"
                onClick={() => setFontSize(sz)}
                aria-pressed={fontSize === sz}
                aria-label={t(sz === 'sm' ? 'a11y:fontDecrease' : sz === 'lg' ? 'a11y:fontIncrease' : 'a11y:fontReset')}
                className={`min-h-[36px] min-w-[36px] cursor-pointer rounded border px-2 text-xs font-bold ${
                  fontSize === sz ? 'border-[var(--color-focus)] bg-[var(--color-focus)] text-[#012348]' : 'border-white/30 text-white hover:bg-white/10'
                }`}
              >
                {i === 0 ? 'अ-' : i === 1 ? 'अ' : 'अ+'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-white/15 px-3 py-3 text-xs text-white/90 sm:px-6 lg:px-10">
        <div className="relative mx-auto flex max-w-[1440px] flex-col items-center justify-center gap-1">
          <div className="font-medium text-white/90 sm:absolute sm:top-1/2 sm:left-0 sm:-translate-y-1/2">
            Visitor: {visitorCount}
          </div>
          <div className="text-center">
            <div>{t('common:copyright')}</div>
            <div className="mt-0.5 font-medium text-white/90">
              Website developed and maintained by Arovia Solutions
            </div>
          </div>
        </div>
      </div>

      <Dialog open={Boolean(policyModal)} onOpenChange={(open) => !open && setPolicyModal(null)}>
        <DialogContent
          title={
              policyModal === 'privacy'
                ? t('common:privacyPolicy')
                : policyModal === 'terms'
                  ? t('common:termsTitle')
                  : policyModal === 'cookies'
                    ? language === 'en' ? 'Cookies & Storage Notice' : 'कुकीज व स्टोरेज धोरण'
                    : t('common:accessibilityStatement')
          }
        >
          <p className="text-base leading-relaxed">
            {policyModal === 'privacy'
              ? t('common:privacyText')
              : policyModal === 'terms'
                ? t('common:termsText')
                : policyModal === 'cookies'
                  ? language === 'en'
                    ? 'This static portal does not use third-party tracking or advertising cookies. Only your selected language, font size, and local visitor counter are stored safely in your browser.'
                    : 'हे स्टॅटिक पोर्टल कोणतेही थर्ड-पार्टी ट्रॅकिंग किंवा जाहिरात कुकीज वापरत नाही. फक्त भाषा, अक्षर आकार आणि व्हिजिटर संख्या तुमच्या ब्राउझरमध्ये स्थानिकरीत्या साठवली जाते.'
                  : t('common:accessibilityText')}
          </p>
        </DialogContent>
      </Dialog>
    </footer>
  );
}
