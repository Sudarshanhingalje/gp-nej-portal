import { ArrowRight, Send, X } from 'lucide-react';
import { CHATBOT_MAIN_MENU, CHATBOT_UI } from '../../data/chatbot';
import { localize } from '../../lib/localize';

export function MarathiFaqChatPanel({
  language,
  chat,
  question,
  setQuestion,
  suggestions,
  onAsk,
  onNavigate,
  onClose,
  onReset,
}) {
  return (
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
          onClick={onClose}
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
                onClick={() => onNavigate(item.answer.to)}
                className="mt-2 inline-flex min-h-10 cursor-pointer items-center gap-1 rounded-lg bg-[#0B6848] px-3 font-semibold text-white hover:bg-[#075239]"
              >
                <span>{localize(item.answer.label, language)}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}

        <div className="flex flex-wrap gap-2">
          {suggestions.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => onAsk(item)}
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
                onClick={() => onNavigate(item.to)}
                className="min-h-10 cursor-pointer rounded-lg border border-slate-200 px-2 py-2 text-left text-xs font-semibold text-slate-800 hover:border-emerald-400 hover:bg-emerald-50"
              >
                {localize(item.label, language)}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onReset}
            className="mt-2 min-h-10 w-full cursor-pointer rounded-lg bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] px-3 text-sm font-bold text-white shadow-xs transition-colors hover:from-[#1E40AF] hover:to-[#1D4ED8]"
          >
            {localize(CHATBOT_UI.resetChat, language)}
          </button>
        </div>
      </div>

      <form
        className="flex gap-2 border-t p-3"
        onSubmit={(e) => {
          e.preventDefault();
          onAsk(question);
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
  );
}
