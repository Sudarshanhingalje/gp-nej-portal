export function MarketCard({ entry, category, lang, t, onOpen }) {
  const discount = entry.price && entry.old > entry.price
    ? Math.round((entry.old - entry.price) / entry.old * 100) : 0;
  return <article className="card">
    <div className="cardImg">
      <img loading="lazy" src={entry.images[0]} alt={entry.name[lang]}/>
      <span className="demo">{t.demo}</span>
      {entry.badge ? <span className="badgeTag">{entry.badge[lang]}</span> : null}
    </div>
    <div className="cardBody">
      <div className="meta">{entry.type === 'service' ? t.types[2] : t.types[1]} · {category[lang]}</div>
      <h3>{entry.name[lang]}</h3><div className="sub">{entry.owner[lang]}</div>
      {entry.price ? <div className="price">₹{entry.price.toLocaleString('en-IN')}
        {entry.old && <span className="old">₹{entry.old}</span>}
        {discount > 0 && <span className="off">{discount}%</span>}
      </div> : <div className="price market-price-label">{t.price}</div>}
      <div className="cardFoot"><span className="available">● {entry.availability[lang]}</span>
        <button type="button" className="view" onClick={() => onOpen(entry)}>{t.view}</button>
      </div>
    </div>
  </article>;
}
