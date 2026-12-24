import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  CHATBOT_ANSWERS,
  CHATBOT_QUICK_QUESTIONS,
  CHATBOT_UI,
} from '../../data/chatbot';
import { CHATBOT_MEDIA } from '../../data/media';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { MarathiFaqChatPanel } from './MarathiFaqChatPanel';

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
        <MarathiFaqChatPanel
          language={language}
          chat={chat}
          question={question}
          setQuestion={setQuestion}
          suggestions={currentSuggestions}
          onAsk={ask}
          onNavigate={(to) => {
            setOpen(false);
            navigate(to);
          }}
          onClose={() => setOpen(false)}
          onReset={() => {
            setChat([]);
            setQuestion('');
          }}
        />
      )}

      <div className="relative flex items-end justify-end">
        {!open && showBubble && (
          <div className="absolute right-[54px] bottom-[calc(100%-8px)] w-[min(calc(100vw-6rem),310px)] rounded-[1.25rem] border-2 border-emerald-200 bg-white px-3.5 py-2.5 text-[clamp(.78rem,3.4vw,0.98rem)] leading-snug text-slate-900 shadow-[0_8px_30px_-12px_rgba(15,23,42,.35)] sm:right-[64px] sm:px-4 sm:py-3">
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
          className="relative grid h-[88px] w-[60px] shrink-0 cursor-pointer place-items-end bg-transparent p-0 transition hover:-translate-y-0.5 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 sm:h-[108px] sm:w-[72px]"
        >
          <img
            src={CHATBOT_MEDIA.avatar.src}
            alt=""
            className="h-full w-full object-contain object-bottom"
          />
          {!showBubble && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0.5 left-1/2 z-20 max-w-[94%] -translate-x-1/2 rounded-full border border-[#D97706]/60 bg-gradient-to-r from-[#FFF8DB] via-[#FDE047] to-[#FEF08A] px-1.5 py-0.5 text-[8.5px] leading-none font-extrabold whitespace-nowrap text-[#064E3B] shadow-[0_2px_10px_rgba(250,204,21,0.55)] sm:bottom-0.5 sm:px-1.5 sm:text-[9.5px]"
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
