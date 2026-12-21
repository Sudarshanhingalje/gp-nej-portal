import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Send, X } from 'lucide-react';
import {
  CHATBOT_ANSWERS,
  CHATBOT_MAIN_MENU,
  CHATBOT_QUICK_QUESTIONS,
  CHATBOT_UI,
} from '../../data/chatbot';
import { CHATBOT_MEDIA } from '../../data/media';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';

function answerFor(question) {
  const q = question.toLocaleLowerCase('mr');
  return (
    CHATBOT_ANSWERS.find((item) => item.keys.some((key) => q.includes(key.toLowerCase()))) ||
    CHATBOT_UI.fallback
  );
}

export function MarathiFaqBot() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [chat, setChat] = useState([]);
  const language = useUiStore((s) => s.language);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [showBubble, setShowBubble] = useState(
    () => pathname === '/' && (typeof window === 'undefined' || window.scrollY < 240)
  );
  const hidden = pathname.startsWith('/admin/');
  const currentSuggestions = useMemo(
    () => CHATBOT_QUICK_QUESTIONS.map((q) => localize(q, language)),
    [language]
  );

  useEffect(() => {
    if (!showBubble) return undefined;
    if (pathname !== '/' || open) {
      setShowBubble(false);
      return undefined;
    }

    const timer = window.setTimeout(() => setShowBubble(false), 7000);
    const handleScroll = () => {
      if (window.scrollY >= 240) {
        setShowBubble(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [showBubble, pathname, open]);

  function ask(value) {
    const text = value.trim();
    if (!text) return;
    const answer = answerFor(text);
    setChat((items) => [...items, { question: text, answer }]);
    setQuestion('');
  }

  if (hidden) return null;

  return (
    <div className="fixed right-3 bottom-3 z-[80] flex max-w-[calc(100vw-1.5rem)] flex-col items-end sm:right-5 sm:bottom-5">
      {open && (
        <section
          aria-label={localize(CHATBOT_UI.regionLabel, language)}
          className="mb-3 flex max-h-[min(76dvh,620px)] w-[min(calc(100vw-1.5rem),400px)] flex-col overflow-hidden rounded-[1.4rem] border border-emerald-200 bg-white shadow-[0_18px_55px_-18px_rgba(15,23,42,.48)]"
        >
          <header className="flex items-center justify-between bg-[#0B6848] px-4 py-3 text-white">
            <div>
              <b className="text-lg">{localize(CHATBOT_UI.name, language)}</b>
              <small className="block text-emerald-100">
                {localize(CHATBOT_UI.subtitle, language)}
              </small>
            </div>
            <button
              type="button"
              aria-label={localize(CHATBOT_UI.closeLabel, language)}
              onClick={() => setOpen(false)}
              className="cursor-pointer rounded-lg p-2 hover:bg-white/15"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </header>

          <div
            className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain p-3 sm:p-4"
            aria-live="polite"
          >
            <p className="rounded-xl border border-emerald-100 bg-[#F1FAF5] p-3 text-sm text-slate-900">
              {localize(CHATBOT_UI.welcome, language)}
            </p>

            {!chat.length && (
              <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                {localize(CHATBOT_UI.commonHeading, language)}
              </p>
            )}

            {chat.map((item, index) => (
              <div key={`${item.question}-${index}`} className="space-y-2">
                <p className="ml-8 rounded-xl bg-emerald-50 p-3 text-sm text-slate-900">
                  {item.question}
                </p>
                <div className="mr-5 rounded-xl bg-slate-100 p-3 text-sm text-slate-900">
                  <p>{localize(item.answer.text, language)}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      navigate(item.answer.to);
                    }}
                    className="mt-2 inline-flex min-h-10 cursor-pointer items-center gap-1 rounded-lg bg-[#0B6848] px-3 font-semibold text-white hover:bg-[#075239]"
                  >
                    <span>{localize(item.answer.label, language)}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}

            <div className="flex flex-wrap gap-2">
              {currentSuggestions.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => ask(item)}
                  className="cursor-pointer rounded-full border border-emerald-200 bg-white px-3 py-2 text-left text-xs font-medium text-emerald-950 transition hover:bg-emerald-50"
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="border-t pt-3">
              <p className="mb-2 text-xs font-bold text-slate-600">
                {localize(CHATBOT_UI.mainMenuHeading, language)}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {CHATBOT_MAIN_MENU.map((item) => (
                  <button
                    key={item.to}
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      navigate(item.to);
                    }}
                    className="min-h-10 cursor-pointer rounded-lg border border-slate-200 px-2 py-2 text-left text-xs font-semibold text-slate-800 hover:border-emerald-400 hover:bg-emerald-50"
                  >
                    {localize(item.label, language)}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setChat([]);
                  setQuestion('');
                }}
                className="mt-2 min-h-10 w-full cursor-pointer rounded-lg bg-slate-100 px-3 text-sm font-semibold text-slate-700 hover:bg-slate-200"
              >
                {localize(CHATBOT_UI.resetChat, language)}
              </button>
            </div>
          </div>

          <form
            className="flex gap-2 border-t p-3"
            onSubmit={(e) => {
              e.preventDefault();
              ask(question);
            }}
          >
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              aria-label={localize(CHATBOT_UI.inputLabel, language)}
              placeholder={localize(CHATBOT_UI.inputPlaceholder, language)}
              className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 focus:outline-none"
            />
            <button
              type="submit"
              aria-label={localize(CHATBOT_UI.sendLabel, language)}
              className="cursor-pointer rounded-lg bg-[#0B6848] px-3 text-white hover:bg-[#075239]"
            >
              <Send size={18} aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      <div className="relative flex items-end justify-end">
        {!open && showBubble && (
          <div className="absolute right-[66px] bottom-[calc(100%-10px)] w-[min(calc(100vw-6.5rem),330px)] rounded-[1.35rem] border-2 border-emerald-200 bg-white px-4 py-3 text-[clamp(.8rem,3.6vw,1.08rem)] leading-snug text-slate-900 shadow-[0_8px_30px_-12px_rgba(15,23,42,.35)] sm:right-[82px] sm:px-5 sm:py-4">
            <span aria-hidden="true">👋 </span>
            {localize(CHATBOT_UI.bubblePrefix, language)}
            <strong className="text-emerald-800">{localize(CHATBOT_UI.name, language)}.</strong>
            {localize(CHATBOT_UI.bubbleSuffix, language)}
            <svg
              aria-hidden="true"
              viewBox="0 0 34 28"
              className="absolute right-1 -bottom-[24px] h-7 w-[34px] overflow-visible sm:right-2"
            >
              <path
                d="M2 1H31L24 25L2 1Z"
                fill="white"
                stroke="#A7F3D0"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path d="M3 1H29" stroke="white" strokeWidth="3" />
            </svg>
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            setShowBubble(false);
            setOpen((value) => !value);
          }}
          aria-expanded={open}
          aria-label={
            open ? localize(CHATBOT_UI.closeLabel, language) : localize(CHATBOT_UI.openLabel, language)
          }
          className="relative grid h-[112px] w-[76px] shrink-0 cursor-pointer place-items-end bg-transparent p-0 transition hover:-translate-y-0.5 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 sm:h-[144px] sm:w-[96px]"
        >
          <img
            src={CHATBOT_MEDIA.avatar.src}
            alt=""
            className="h-full w-full object-contain object-bottom"
          />
          {!showBubble && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0.5 left-1/2 z-20 max-w-[94%] -translate-x-1/2 rounded-full border border-[#D97706]/60 bg-gradient-to-r from-[#FFF8DB] via-[#FDE047] to-[#FEF08A] px-1.5 py-0.5 text-[9.5px] leading-none font-extrabold whitespace-nowrap text-[#064E3B] shadow-[0_2px_10px_rgba(250,204,21,0.55)] sm:bottom-1 sm:px-2 sm:text-[11px]"
            >
              {localize(CHATBOT_UI.name, language)}
            </span>
          )}
          <span className="sr-only">{localize(CHATBOT_UI.name, language)}</span>
        </button>
      </div>
    </div>
  );
}
