import { useState } from 'react';
import { ChevronDown, LogIn } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { NAV_ITEMS } from './navConfig';

export function MobileMenu({ isOpen, onClose, onOpenLogin }) {
  const { t } = useTranslation('nav');
  const [expandedKey, setExpandedKey] = useState(null);

  if (!isOpen) return null;

  return (
    <div className="border-t border-[#DDD7C8] bg-[#FAF8F2] px-4 pb-4 lg:hidden">
      <ul className="m-0 list-none space-y-1 p-0 pt-2">
        {NAV_ITEMS.map((item) => {
          if (!item.children) {
            return (
              <li key={item.key}>
                <Link
                  to={item.to}
                  onClick={onClose}
                  className="flex min-h-[44px] items-center rounded px-3 py-2 text-base font-semibold text-[#111827] no-underline hover:bg-black/5"
                >
                  {t(item.key)}
                </Link>
              </li>
            );
          }

          const expanded = expandedKey === item.key;
          return (
            <li key={item.key}>
              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setExpandedKey(expanded ? null : item.key)}
                className="flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded px-3 py-2 text-base font-semibold text-[#111827] hover:bg-black/5"
              >
                <span>{t(item.key)}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              {expanded ? (
                <ul className="m-0 ml-3 list-none space-y-1 border-l-2 border-[#CF9D5D] pl-3">
                  {item.children.map((child) => (
                    <li key={child.key}>
                      <Link
                        to={child.to}
                        onClick={onClose}
                        className="flex min-h-[44px] items-center rounded px-3 py-2 text-sm font-medium text-[#1F2937] no-underline hover:bg-black/5"
                      >
                        {t(child.key)}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        onClick={() => {
          onClose();
          onOpenLogin();
        }}
        className="mt-3 flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#1D63EB] px-4 py-2 text-base font-bold text-white"
      >
        <LogIn className="h-4 w-4" aria-hidden="true" />
        <span>{t('adminLogin')}</span>
      </button>
    </div>
  );
}
