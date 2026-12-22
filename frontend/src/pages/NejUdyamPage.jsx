import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { PageMeta } from '../components/common/PageMeta';
import { useUdyam } from '../features/udyam/useUdyam';
import { marketCategories, marketEntries, marketServices, marketText } from '../features/udyam/marketData';
import { MarketCard } from '../features/udyam/MarketCard';
import { MarketDetail } from '../features/udyam/MarketDetail';
import { UdyamBrand, UdyamTitle } from '../features/udyam/UdyamBrand';
import { MarketHeroSlider } from '../features/udyam/MarketHeroSlider';
import { UdyamCategoryIcon, UdyamServiceIcon } from '../features/udyam/udyamIcons';
import '../features/udyam/market.css';
import '../features/udyam/market-polish.css';

const categoryName = (id) => marketCategories.find((c) => c[0] === id)?.[2] || marketCategories[5][2];
const legacyIds = { 'demo-food':'d1', 'demo-service':'d5' };
function goTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior:'smooth', block:'start' });
}
export default function NejUdyamPage() {
  const { lang } = useUdyam();
  const t = marketText[lang];
  const { businessId, productId } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const initialId = params.get('listing') || legacyIds[businessId] || businessId;
  const [selected, setSelected] = useState(() => marketEntries.find((e) => e.id === initialId) || null);
  const [active, setActive] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('latest');
  const [heroQuery, setHeroQuery] = useState('');
  const results = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    const list = marketEntries.filter((e) => {
      const matches = active === 'all'
        || (active === 'under500' ? (e.price != null && e.price <= 500) : (e.category === active || e.type === active));
      const fields = [e.name, e.owner, e.description, categoryName(e.category), e.keywords];
      return matches && (!term || fields.flatMap((f) => typeof f === 'string' ? [f] : Object.values(f))
        .join(' ').toLocaleLowerCase().includes(term));
    });
    if (sort === 'alpha') list.sort((a,b) => a.name[lang].localeCompare(b.name[lang], lang));
    if (sort === 'low') list.sort((a,b) => (a.price ?? Infinity) - (b.price ?? Infinity));
    if (sort === 'high') list.sort((a,b) => (b.price ?? -Infinity) - (a.price ?? -Infinity));
    return list;
  }, [active, query, sort, lang]);
  function filter(id) { setActive(id); goTo('market-directory'); }
  function search() { setActive('all'); setQuery(heroQuery); goTo('market-directory'); }
  function close() {
    setSelected(null);
    if (businessId || params.has('listing')) navigate('/nej-udyam', { replace:true });
  }
  const cards = (entries) => entries.map((entry) => <MarketCard key={entry.id} entry={entry}
    category={categoryName(entry.category)} lang={lang} t={t} onOpen={setSelected}/>);
  const heading = (title, note, action) => <div className="sectionHead"><div><h2>{title}</h2><p>{note}</p></div>{action}</div>;
  return <div className="udyam-market" id="market-home">
    <PageMeta title={lang === 'mr' ? 'नेज उद्यम' : 'Nej Udyam'} description={t.intro}/>
    <UdyamTitle lang={lang}/>
    <section className="hero"><div className="wrap heroGrid">
      <div><UdyamBrand/><div className="eyebrow">{t.eyebrow}</div><h1>{t.hero.split(', ')[0]},<br/><span className="heroAccent">{t.hero.split(', ').slice(1).join(', ')}</span></h1><p>{t.intro}</p>
        <form className="searchbox" onSubmit={(e) => { e.preventDefault(); search(); }}>
          <input value={heroQuery} onChange={(e) => setHeroQuery(e.target.value)} placeholder={t.search} aria-label={t.search}/>
          <button type="submit">{t.searchButton}</button>
        </form>
        <div className="heroActions"><button type="button" className="primary" onClick={() => goTo('market-directory')}>{t.browse}</button>
          <button type="button" className="secondary" onClick={() => goTo('market-register')}>{t.register}</button></div>
        <div className="trust"><span>{t.trust1}</span><span>{t.trust2}</span></div>
      </div>
      <MarketHeroSlider lang={lang}/>
    </div></section>
    <section className="section" id="market-categories"><div className="wrap">
      {heading(t.categories, t.categoryNote, <button className="textlink" onClick={() => filter('all')}>{t.all}</button>)}
      <div className="cats">{marketCategories.map(([id, , name]) => <button key={id} type="button" className={'cat ' + (active === id ? 'active' : '')}
        onClick={() => filter(id)}><div className="ico"><UdyamCategoryIcon id={id} /></div><b>{name[lang]}</b><small>{t.choose}</small></button>)}</div>
    </div></section>
    <section className="section market-featured"><div className="wrap">
      {heading(t.featured, t.featuredNote)}<div className="grid">{cards(marketEntries.slice(0,4))}</div>
    </div></section>
    <section className="section market-latest"><div className="wrap">
      {heading(t.latest, t.latestNote)}<div className="grid">{cards(marketEntries.filter((e) => e.type === 'product'))}</div>
    </div></section>
    <section className="section" id="market-services"><div className="wrap">
      {heading(t.services, t.servicesNote)}
      <div className="serviceStrip">{marketServices.map(([, name, note]) => <div className="service" key={name.en}>
        <span className="serviceIco"><UdyamServiceIcon nameEn={name.en} /></span>
        <div><strong>{name[lang]}</strong><small>{note[lang]}</small></div></div>)}</div>
    </div></section>
    <section className="section" id="market-directory"><div className="wrap">
      {heading(t.directory, t.directoryNote)}
      <div className="directoryTools"><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.search} aria-label={t.search}/>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label={t.sorts[0]}>
          {['latest','alpha','low','high'].map((id,i) => <option key={id} value={id}>{t.sorts[i]}</option>)}
        </select></div>
      <div className="pillrow">{[['all',t.types[0]],['product',t.types[1]],['service',t.types[2]],['under500',t.types[3]],
        ...marketCategories.map(([id,,name]) => [id,name[lang]])].map(([id,name]) =>
        <button key={id} type="button" className={'pill ' + (active === id ? 'active' : '')}
          aria-pressed={active === id} onClick={() => setActive(id)}>{name}</button>)}</div>
      {results.length ? <div className="grid">{cards(results)}</div> :
        <div className="empty" role="status">{t.noResults}<br/><small>{t.retry}</small></div>}
    </div></section>
    <section className="section" id="market-register"><div className="wrap"><div className="register">
      <div><h2>{t.registerTitle}</h2><p>{t.registerNote}</p>
        <p className="disclaimer">{t.disclaimer}</p>
        <p><small>© 2026 {lang === 'mr' ? 'नेज उद्यम' : 'Nej Udyam'}</small></p>
      </div>
      <Link className="secondary" to="/contact">{t.registerButton}</Link>
    </div></div></section>
    {selected && <MarketDetail key={selected.id + (productId || '')} entry={selected} initialProductId={productId} category={categoryName(selected.category)}
      lang={lang} t={t} onClose={close}/>}
  </div>;
}
