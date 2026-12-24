import { useMemo, useState } from 'react';
import { ArrowRight, CalendarDays, ExternalLink, Newspaper, Play, Search, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Section } from '../../components/common/Section';
import { SectionTitle } from '../../components/common/SectionTitle';
import { MEDIA_MANIFEST } from '../../config/mediaManifest';
import { NEWS_MEDIA_ITEMS } from '../../data/newsMedia';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';

function NewspaperClipping({ item, language }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-[#d9cfb6] bg-[#fffdf5] p-4 text-[#25231f] shadow-[0_8px_22px_rgba(52,43,25,0.13)] sm:p-5">
      <div className="absolute top-3 right-3 rounded-sm border border-[#9f392c]/30 bg-[#fff2ed] px-2 py-0.5 text-[10px] font-extrabold tracking-wide text-[#9f392c]">{language === 'en' ? 'SAMPLE CLIPPING' : 'नमुना कात्रण'}</div>
      <div className="border-b-4 border-double border-[#28251f] pb-2 pr-28">
        <p className="font-serif text-xl font-black tracking-tight sm:text-2xl">{language === 'en' ? 'VILLAGE NEWS' : 'ग्रामवार्ता'}</p>
        <p className="text-[9px] font-semibold tracking-[0.12em] text-[#655d50]">{language === 'en' ? 'DEMO EDITION · NOT A REAL PUBLICATION' : 'डेमो मांडणी · प्रत्यक्ष प्रकाशन नाही'}</p>
      </div>
      <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.08em] text-[#6f624e]">{language === 'en' ? 'LOCAL DEVELOPMENT' : 'ग्रामविकास विशेष'}</p>
      <h3 className="mt-1 font-serif text-lg leading-snug font-black sm:text-xl">{localize(item.title, language)}</h3>
      <div className="mt-3 grid grid-cols-[1fr_0.9fr] gap-3 border-y border-[#d7ceba] py-3">
        <img src={item.image} alt={localize(item.alt, language)} loading="lazy" decoding="async" className="h-24 w-full rounded-sm object-cover grayscale-[18%] sm:h-28" />
        <div aria-hidden="true" className="space-y-1.5 pt-1">
          <div className="h-1.5 w-full bg-[#bdb5a4]" /><div className="h-1.5 w-[92%] bg-[#c9c1b0]" />
          <div className="h-1.5 w-[96%] bg-[#c9c1b0]" /><div className="h-1.5 w-[78%] bg-[#c9c1b0]" />
          <div className="h-1.5 w-[90%] bg-[#c9c1b0]" />
        </div>
      </div>
      <p className="mt-2 line-clamp-2 text-[10px] leading-relaxed text-[#625d52]">{localize(item.summary, language)}</p>
    </div>
  );
}

function StoryCard({ item, language, labels }) {
  const isPress = item.type === 'press';
  const typeClass = isPress ? 'bg-[#fff3d9] text-[#7a4b12]' : 'bg-[#edf3fb] text-[#174a7e]';
  return (
    <article className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-[0_5px_18px_rgba(15,35,60,0.07)] transition-shadow hover:shadow-[0_12px_28px_rgba(15,35,60,0.12)]">
      {isPress ? <div className="p-3"><NewspaperClipping item={item} language={language} /></div> : (
        <div className="relative overflow-hidden bg-[#edf0f4]">
          <img src={item.image} alt={localize(item.alt, language)} width="720" height="450" loading="lazy" decoding="async" className="h-48 w-full object-cover sm:h-52" />
          <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[var(--color-primary)] shadow-sm">{labels.news}</span>
        </div>
      )}
      <div className="px-4 pb-4 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className={'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ' + typeClass}>
            {isPress ? <Newspaper className="h-3.5 w-3.5" aria-hidden="true" /> : <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />}{isPress ? labels.press : labels.news}
          </span>
          <span className="text-[11px] text-[var(--color-text-muted)]">{localize(item.date, language)}</span>
        </div>
        <h3 className="mt-3 text-base leading-snug font-extrabold text-[var(--color-primary)] sm:text-lg">{localize(item.title, language)}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">{localize(item.summary, language)}</p>
        <p className="mt-3 border-t border-[var(--color-border)] pt-2 text-[11px] font-semibold text-[#9f392c]">{labels.sample}</p>
      </div>
    </article>
  );
}

export function NewsMediaSection({ compact = false }) {
  const { t } = useTranslation('newsMedia');
  const language = useUiStore((state) => state.language);
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [playing, setPlaying] = useState(false);
  const items = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    return NEWS_MEDIA_ITEMS.filter((item) => {
      const matchesType = filter === 'all' || item.type === filter;
      const text = [localize(item.title, language), localize(item.summary, language)].join(' ').toLocaleLowerCase();
      return matchesType && (!term || text.includes(term));
    }).slice(0, compact ? 3 : undefined);
  }, [compact, filter, language, query]);
  const labels = { news: t('newsLabel'), press: t('pressLabel'), sample: t('sampleNotice') };
  const videoId = MEDIA_MANIFEST.newsMedia.videoId;

  return (
    <Section id="news-media" bg="surface">
      <SectionTitle title={t('title')} subtitle={t('subtitle')} to={compact ? '/news-media' : undefined} />
      {!compact ? (
        <div className="mb-6 grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="rounded-2xl border border-[#e5dcc8] bg-[#f8f5ec] p-3 sm:p-5">
            <div className="mb-3 flex items-center gap-2 text-sm font-bold text-[var(--color-primary)]"><Newspaper className="h-4 w-4" aria-hidden="true" />{t('clippingPreview')}</div>
            <NewspaperClipping item={NEWS_MEDIA_ITEMS.find((item) => item.type === 'press')} language={language} />
          </div>
          <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-[0_8px_25px_rgba(15,35,60,0.09)]">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border)] px-4 py-3">
              <div><p className="text-sm font-extrabold text-[var(--color-primary)]">{t('videoTitle')}</p><p className="text-xs text-[var(--color-text-muted)]">{t('videoDemoNote')}</p></div>
              <Youtube className="h-5 w-5 shrink-0 text-[#d32626]" aria-hidden="true" />
            </div>
            <div className="relative aspect-video bg-[#e7ebf0]">
              {playing ? (
                <iframe title={t('videoTitle')} src={'https://www.youtube.com/embed/' + videoId + '?autoplay=1&rel=0'} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen loading="lazy" className="h-full w-full border-0" />
              ) : (
                <button type="button" onClick={() => setPlaying(true)} aria-label={t('playVideo')} className="group relative block h-full w-full cursor-pointer overflow-hidden border-0 bg-[#e7ebf0] p-0 text-left">
                  <img src={MEDIA_MANIFEST.newsMedia.videoThumbnail} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  <span aria-hidden="true" className="absolute inset-0 bg-[#012348]/35 transition-colors group-hover:bg-[#012348]/45" />
                  <span className="absolute top-1/2 left-1/2 flex h-14 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-[#e62117] text-white shadow-xl transition-transform group-hover:scale-105"><Play className="h-7 w-7 fill-current" aria-hidden="true" /></span>
                  <span className="absolute right-3 bottom-3 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-semibold text-white">{t('sampleNotice')}</span>
                </button>
              )}
            </div>
            <div className="px-4 py-3">
              <a href={MEDIA_MANIFEST.newsMedia.videoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#e5b7b7] bg-[#fff5f5] px-3 text-sm font-bold text-[#b42318] no-underline hover:bg-[#feecec]"><ExternalLink className="h-4 w-4" aria-hidden="true" />{t('openOnYoutube')}</a>
            </div>
          </div>
        </div>
      ) : null}

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label={t('filterLabel')}>
          {['all', 'news', 'press'].map((value) => {
            const selected = filter === value;
            const selectedClass = selected ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white' : 'border-[var(--color-border)] bg-white text-[var(--color-text)] hover:border-[var(--color-gold)]';
            const labelKey = value === 'all' ? 'filterAll' : value === 'news' ? 'filterNews' : 'filterPress';
            return <button key={value} type="button" aria-pressed={selected} onClick={() => setFilter(value)} className={'min-h-10 rounded-full border px-4 text-sm font-bold transition-colors ' + selectedClass}>{t(labelKey)}</button>;
          })}
        </div>
        {!compact ? <label className="relative block w-full sm:max-w-xs">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]" aria-hidden="true" />
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('searchPlaceholder')} aria-label={t('searchLabel')} className="min-h-11 w-full rounded-xl border border-[var(--color-border)] bg-white pr-3 pl-9 text-sm text-[var(--color-text)]" />
        </label> : null}
      </div>

      {items.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{items.map((item) => <StoryCard key={item.id} item={item} language={language} labels={labels} />)}</div>
      ) : <p className="rounded-xl border border-dashed border-[var(--color-border)] bg-white px-4 py-8 text-center text-sm text-[var(--color-text-muted)]">{t('noResults')}</p>}
      {compact ? <div className="mt-5 text-center"><Link to="/news-media" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 py-2 text-sm font-bold text-white no-underline hover:bg-[var(--color-primary-hover)]">{t('viewAll')}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></div> : null}
    </Section>
  );
}