import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Facebook,
  Globe,
  Image,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  PlayCircle,
  Send,
  Share2,
  Youtube,
} from 'lucide-react';
import { popupText, productsFor } from './marketProducts';
import { publicProductUrl, productMetadata } from './productMetadata';
import { demoContacts } from './demoContacts';

const DEFAULT_DEMO_VIDEO_URL = 'https://youtu.be/hV8k1VezhY4?si=vq1nCj1XCzLepa4g';

const socials = [
  ['instagram', 'Instagram', Instagram], ['facebook', 'Facebook', Facebook],
  ['youtube', 'YouTube', Youtube], ['website', 'Website', Globe]
];

function ContactLinks({ entry, product, lang, t, p }) {
  const phone = entry.phone?.replace(/[^\d+]/g, '');
  const wa = entry.whatsapp?.replace(/\D/g, '');
  const url = publicProductUrl(entry.id, product.id);
  const message = lang === 'mr'
    ? ['नमस्कार, मला नेज उद्यमवर तुमचे उत्पादन दिसले.', 'उत्पादन: ' + product.name.mr,
      product.unit && 'प्रमाण: ' + product.unit.mr,
      product.price != null && 'वेबसाईटवरील किंमत: ₹' + product.price.toLocaleString('en-IN'),
      'कृपया उपलब्धता आणि डिलिव्हरीबद्दल माहिती द्यावी.', url].filter(Boolean).join('\n')
    : ['Hello, I found your product on Nej Udyam.', 'Product: ' + product.name.en,
      product.unit && 'Quantity: ' + product.unit.en,
      product.price != null && 'Website price: ₹' + product.price.toLocaleString('en-IN'),
      'Please share availability and delivery details.', url].filter(Boolean).join('\n');
  return <>
    {phone ? <a className="call" href={'tel:' + phone}><Phone size={16}/> {t.call.replace('☎ ', '')}</a>
      : <button className="call" disabled title={p.unavailable}><Phone size={16}/> {t.call.replace('☎ ', '')}</button>}
    {wa ? <a className="wa" href={'https://wa.me/' + wa + '?text=' + encodeURIComponent(message)} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp</a>
      : <button className="wa" disabled title={p.unavailable}><MessageCircle size={16}/> WhatsApp</button>}
  </>;
}

function SocialLinks({ entry, p }) {
  const links = socials.filter(([key]) => entry.social?.[key]);
  return <div className="market-social"><b>{p.social}</b>
    {links.length ? <div className="market-social-links">{links.map((item) => {
      const [key, label, SocialIcon] = item;
      return <a key={key} href={entry.social[key]} target="_blank" rel="noreferrer" aria-label={label} title={label}>
        <SocialIcon size={19}/> <span>{key === 'website' ? p.website : label}</span>
      </a>;
    })}</div> : <small>{p.noSocial}</small>}
  </div>;
}

function ShareLinks({ entry, product, t, p, lang }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('');
  const url = publicProductUrl(entry.id, product.id);
  async function sharePhoto() {
    try {
      const response = await fetch(product.image);
      if (!response.ok) throw new Error('Photo unavailable');
      const blob = await response.blob();
      const file = new File([blob], product.id + '.jpg', { type:blob.type || 'image/jpeg' });
      if (!navigator.canShare?.({ files:[file] })) throw new Error('File sharing unavailable');
      await navigator.share({ files:[file], title:product.name[lang], text:product.name[lang] + '\n' + url });
    } catch (error) {
      if (error.name !== 'AbortError') setStatus(lang === 'mr'
        ? 'या ब्राउझरमध्ये फोटो शेअर उपलब्ध नाही. फोटो सेव्ह करून शेअर करा.'
        : 'Photo sharing is unavailable in this browser. Save the photo and share it.');
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setStatus(p.instagramNote);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setStatus(p.shareFailed + ' ' + url);
    }
  }
  async function instagram() {
    if (navigator.share) {
      try { await navigator.share({ title:entry.name[lang], url }); return; }
      catch (error) { if (error.name === 'AbortError') return; }
    }
    await copy();
  }
  return <div className="market-share">
    <button
      type="button"
      className={'market-share-toggle' + (open ? ' is-open' : '')}
      aria-expanded={open}
      onClick={() => setOpen(!open)}
    >
      <Share2 size={16} aria-hidden="true" />
      <span>{t.share.replace('↗ ', '')}</span>
    </button>
    {open && <div className="market-share-options">
      <button type="button" onClick={sharePhoto}>
        <Image size={15} aria-hidden="true" />
        <span>{lang === 'mr' ? 'फोटोसह शेअर करा' : 'Share photo'}</span>
      </button>
      <a href={product.image} download>
        <Download size={15} aria-hidden="true" />
        <span>{lang === 'mr' ? 'फोटो सेव्ह करा' : 'Save photo'}</span>
      </a>
      <a href={'https://wa.me/?text=' + encodeURIComponent(url)} target="_blank" rel="noreferrer">
        <MessageCircle size={15} aria-hidden="true" />
        <span>{p.shareWhatsApp}</span>
      </a>
      <button type="button" onClick={instagram}>
        <Instagram size={15} aria-hidden="true" />
        <span>{p.shareInstagram}</span>
      </button>
      <a href={'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url)} target="_blank" rel="noreferrer">
        <Facebook size={15} aria-hidden="true" />
        <span>Facebook</span>
      </a>
      <a href={'https://t.me/share/url?url=' + encodeURIComponent(url)} target="_blank" rel="noreferrer">
        <Send size={15} aria-hidden="true" />
        <span>Telegram</span>
      </a>
      <a href={'mailto:?body=' + encodeURIComponent(url)}>
        <Mail size={15} aria-hidden="true" />
        <span>Email</span>
      </a>
      <button type="button" onClick={copy}>
        {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
        <span>{copied ? (lang === 'mr' ? 'लिंक कॉपी झाली!' : 'Copied!') : p.copy}</span>
      </button>
      {navigator.share && <button type="button" className="market-share-more" onClick={async () => {
        try { await navigator.share({title:product.name[lang], url}); } catch { /* dismissed */ }
      }}>
        <Share2 size={15} aria-hidden="true" />
        <span>{lang === 'mr' ? 'इतरत्र शेअर करा' : 'More sharing options'}</span>
      </button>}
    </div>}
    {status && <p className="market-share-status" role="status">{status}</p>}
  </div>;
}

export function MarketDetail({ entry, category, lang, t, onClose, initialProductId }) {
  const contact = demoContacts(entry);
  const dialog = useRef(null);
  const products = productsFor(entry);
  const [index, setIndex] = useState(() => Math.max(0, products.findIndex(p => p.id === initialProductId)));
  const product = products[index] || products[0];
  const p = popupText[lang];
  useEffect(() => { dialog.current?.showModal(); }, []);
  useEffect(() => {
    const meta = productMetadata(entry, product, window.location.origin, lang);
    const oldTitle = document.title;
    document.title = meta.title;
    const description = document.querySelector('meta[name="description"]');
    const oldDescription = description?.content;
    if (description) description.content = meta.description;
    const ldScript = document.createElement('script');
    ldScript.type = 'application/ld+json';
    ldScript.id = 'udyam-jsonld';
    ldScript.text = JSON.stringify(meta.schema);
    document.head.appendChild(ldScript);
    return () => {
      document.title = oldTitle;
      if (description && oldDescription != null) description.content = oldDescription;
      ldScript.remove();
    };
  }, [entry, product, lang]);
  return <dialog ref={dialog} className="modalBack show" aria-label={entry.name[lang]}
    onCancel={(e) => { e.preventDefault(); onClose(); }}
    onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
    <div className="modal">
      <button type="button" className="close" onClick={onClose} aria-label={t.close}>×</button>
      <div className="gallery">
        <img className="mainImg" src={product.image} alt={product.name[lang]}/>
        <div className="thumbs" aria-label={p.products}>{products.map((item, i) =>
          <button type="button" key={item.id} className={i === index ? 'market-thumb active' : 'market-thumb'}
            aria-label={item.name[lang]} aria-pressed={i === index} onClick={() => setIndex(i)}>
            <img src={item.image} alt="" loading="lazy"/>
          </button>)}</div>
        <div className="gallery-info-list">
          {[[t.unit, product.unit], [t.availability, product.availability], [t.delivery, product.delivery]]
            .filter(([, value]) => value).map(([label, value]) => (
              <div className="info" key={label}>
                <b>{label}</b>
                <span>{value[lang]}</span>
              </div>
            ))}
        </div>
      </div>
      <div className="details">
        <div className="meta">{category[lang]}</div><h2>{product.name[lang]}</h2>
        <div className="sub">{t.owner}: {entry.owner[lang]} · {t.demo}</div>
        <div className="detailPrice">{product.price != null ? '₹' + product.price.toLocaleString('en-IN') : t.price}
          {product.old && <span className="old"> ₹{product.old}</span>}</div>
        <p>{product.description[lang]}</p>
        {product.updatedAt && <small>{lang === 'mr' ? 'शेवटचे अद्यतन' : 'Last updated'}: {product.updatedAt}</small>}
        <div className="actions">
          <ContactLinks entry={contact} product={product} lang={lang} t={t} p={p}/>
          <ShareLinks entry={entry} product={product} t={t} p={p} lang={lang}/>
        </div>
        <SocialLinks entry={contact} p={p}/>
        <a
          className="market-video-link"
          href={entry.videoUrl || DEFAULT_DEMO_VIDEO_URL}
          target="_blank"
          rel="noreferrer"
        >
          <PlayCircle size={17} aria-hidden="true" />
          <span>{lang === 'mr' ? 'व्यवसाय / उत्पादन व्हिडिओ (Reel) पाहा' : 'Watch Business / Product Video'}</span>
        </a>
        {contact.mapsUrl && <a className="market-map-link" href={contact.mapsUrl} target="_blank" rel="noreferrer">Google Maps · {lang === 'mr' ? 'लोकेशन पाहा' : 'View location'}</a>}
        {contact !== entry && <small className="market-demo-contact">{lang === 'mr'
          ? 'डेमो संपर्क. नंबर काल्पनिक आहे; WhatsApp चॅटसाठी खरा नोंदणीकृत नंबर आवश्यक आहे. नकाशावर गावाचे स्थान दिसेल.'
          : 'Demo contacts. The number is fictional; WhatsApp chat requires a registered number. The map shows the village.'}</small>}
        <div className="notice">{t.notice}</div>
        {entry.id === 'd6' && <p className="market-photo-credit">
          <a href="https://commons.wikimedia.org/wiki/File:Sewing_machine.jpg" target="_blank" rel="noreferrer">
            Sewing machine · אולג קובץ
          </a>{' · '}<a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noreferrer">CC BY-SA 3.0</a>
        </p>}
      </div>
    </div>
  </dialog>;
}
