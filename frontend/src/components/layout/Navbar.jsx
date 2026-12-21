import { Banknote, Globe, LogIn, Menu, Search, X } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { useUiStore } from '../../stores/uiStore';
import { MobileMenu } from './MobileMenu';
import { NAV_ITEMS } from './navConfig';
import { NavDropdown } from './NavDropdown';
import { SiteSearchModal } from './SiteSearchModal';

export function Navbar({ onOpenLogin }) {
  const { t, i18n } = useTranslation(['nav', 'a11y']);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { pathname } = useLocation();
  const language = useUiStore((s) => s.language);
  const setLanguage = useUiStore((s) => s.setLanguage);

  const handleLanguageChange = (e) => {
    const nextLang = e.target.value;
    setLanguage(nextLang);
    i18n.changeLanguage(nextLang);
  };

  return (
    <nav
      aria-label={t('nav:home')}
      className="sticky top-0 z-30 w-full border-b border-[#86B89A]/40 bg-[#25a95c] text-white shadow-xs lg:border-[#DDD7C8] lg:bg-[#EFEBE0] lg:text-[#111827]"
    >
      <a href="#main-content" className="skip-link">
        {t('a11y:skipToMain')}
      </a>

      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-2 px-3 py-1 sm:px-6 lg:px-10">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? t('nav:menuClose') : t('nav:menuOpen')}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 px-1 text-sm font-bold text-white lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
          <span>{t('nav:home')}</span>
        </button>

        <ul className="m-0 hidden list-none flex-nowrap items-center justify-start gap-0.5 p-0 lg:flex">
          {NAV_ITEMS.map((item) =>
            item.children ? (
              <NavDropdown key={item.key} item={item} />
            ) : (
              <li key={item.key}>
                <Link
                  to={item.to}
                  aria-current={pathname === item.to ? 'page' : undefined}
                  className={`inline-flex min-h-[40px] items-center whitespace-nowrap rounded-md px-1.5 py-1.5 text-[13px] font-semibold text-[#111827] no-underline hover:bg-[#E3DEC9]/70 xl:px-2.5 xl:text-[14.5px] ${
                    pathname === item.to ? 'bg-[#E3DEC9] font-bold text-[#012348]' : ''
                  }`}
                >
                  {t(`nav:${item.key}`)}
                </Link>
              </li>
            )
          )}
        </ul>

        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label={t('nav:siteSearch')}
            title={t('nav:siteSearch')}
            className="inline-flex min-h-[36px] min-w-[36px] cursor-pointer items-center justify-center rounded-md border border-[#CBD5E1] bg-white px-2 text-[#111827] hover:bg-[#F3F4F6]"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>

          <Link
            to="/services/tax"
            aria-label={t('nav:taxPaymentAction')}
            title={t('nav:taxPaymentTitle')}
            className="inline-flex min-h-[36px] items-center justify-center gap-1 rounded-md bg-[#1f7a4d] px-2.5 text-[11px] font-bold whitespace-nowrap text-white no-underline shadow-xs hover:bg-[#17623d] sm:gap-1.5 sm:px-3 sm:text-sm"
          >
            <Banknote className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
            <span>{t('nav:taxPaymentAction')}</span>
          </Link>

          <label className="relative inline-flex items-center">
            <Globe
              className="pointer-events-none absolute left-2.5 h-4 w-4 text-white"
              aria-hidden="true"
            />
            <span className="sr-only">{t('a11y:languageLabel')}</span>
            <select
              aria-label={t('a11y:languageLabel')}
              value={language}
              onChange={handleLanguageChange}
              className="min-h-[36px] cursor-pointer rounded-md bg-[#F97316] py-1 pr-2.5 pl-8 text-xs font-bold text-white shadow-xs hover:bg-[#EA580C] sm:text-sm"
            >
              <option value="mr">मराठी</option>
              <option value="en">English</option>
            </select>
          </label>

          <button
            type="button"
            onClick={onOpenLogin}
            className="hidden min-h-[36px] cursor-pointer items-center gap-1.5 rounded-md bg-[#1D63EB] px-3.5 py-1 text-xs font-bold text-white shadow-xs hover:bg-[#1E40AF] sm:inline-flex sm:text-sm"
          >
            <LogIn className="h-4 w-4" aria-hidden="true" />
            <span>{t('nav:adminLogin')}</span>
          </button>
        </div>
      </div>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onOpenLogin={onOpenLogin}
      />
      <SiteSearchModal open={searchOpen} onOpenChange={setSearchOpen} />
    </nav>
  );
}
