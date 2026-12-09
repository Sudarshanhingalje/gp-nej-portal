import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export function NavDropdown({ item }) {
  const { t } = useTranslation('nav');
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const buttonRef = useRef(null);
  const itemRefs = useRef([]);
  const closeTimerRef = useRef(null);
  const openedByHoverRef = useRef(false);

  const openMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpen((prev) => {
      if (!prev) {
        openedByHoverRef.current = true;
      }
      return true;
    });
  };

  const scheduleClose = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = setTimeout(() => {
      openedByHoverRef.current = false;
      setOpen(false);
    }, 120);
  };

  const handleButtonClick = () => {
    if (openedByHoverRef.current) {
      openedByHoverRef.current = false;
      setOpen(true);
      return;
    }
    setOpen((prev) => !prev);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleButtonKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setOpen(true);
      requestAnimationFrame(() => itemRefs.current[0]?.focus());
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  const handleMenuKeyDown = (e, index) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
      buttonRef.current?.focus();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (index + 1) % item.children.length;
      itemRefs.current[next]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (index - 1 + item.children.length) % item.children.length;
      itemRefs.current[prev]?.focus();
    }
  };

  return (
    <li
      ref={containerRef}
      className="relative"
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={handleButtonClick}
        onKeyDown={handleButtonKeyDown}
        className={`inline-flex min-h-[40px] cursor-pointer items-center gap-0.5 whitespace-nowrap rounded-md px-1.5 py-1.5 text-[13px] font-semibold text-[#111827] transition-colors xl:gap-1 xl:px-2.5 xl:text-[14.5px] ${
          open ? 'bg-[#E3DEC9] shadow-2xs' : 'hover:bg-[#E3DEC9]/70'
        }`}
      >
        <span>{t(item.key)}</span>
        <ChevronDown
          className="h-4 w-4"
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div className="absolute top-full left-0 z-40 pt-1.5">
          <ul
            role="menu"
            className="min-w-[250px] rounded-xl border border-[#E5E7EB] bg-white p-1.5 shadow-xl"
          >
          {item.children.map((child, idx) => {
            const isActive = pathname === child.to;
            return (
              <li key={child.key} role="none">
                <Link
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  role="menuitem"
                  to={child.to}
                  onClick={() => setOpen(false)}
                  onKeyDown={(e) => handleMenuKeyDown(e, idx)}
                  className={`group flex min-h-[42px] items-center gap-2.5 rounded-lg px-4 py-2.5 text-[15px] font-medium no-underline transition-colors ${
                    isActive
                      ? 'bg-[#F59E0B] font-semibold text-white'
                      : 'text-[#1F2937] hover:bg-[#F59E0B] hover:text-white focus:bg-[#F59E0B] focus:text-white'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`text-sm ${
                      isActive
                        ? 'text-white'
                        : 'text-[#9CA3AF] group-hover:text-white group-focus:text-white'
                    }`}
                  >
                    •
                  </span>
                  <span>{t(child.key)}</span>
                </Link>
              </li>
            );
          })}
          </ul>
        </div>
      ) : null}
    </li>
  );
}
