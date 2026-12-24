import { useEffect, useState } from 'react';
import { MEDIA_MANIFEST } from '../../config/mediaManifest';

const slides = [
  ['spices', 'घरगुती मसाले', 'Homemade spices'],
  ['bag', 'स्थानिक हस्तकला', 'Local handicrafts'],
  ['papad', 'घरगुती खाद्यपदार्थ', 'Homemade foods'],
  ['tailoring', 'शिवणकाम व वस्त्रोद्योग', 'Tailoring and textiles'],
  ['events', 'स्थानिक कार्यक्रम सेवा', 'Local event services']
];

export function MarketHeroSlider({ lang }) {
  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState(null);
  const mr = lang === 'mr';
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPrevious(current);
      setCurrent((current + 1) % slides.length);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [current]);
  return <div className="heroPhoto market-cinematic" aria-label={mr ? 'स्थानिक व्यवसायांचे फोटो' : 'Local business photos'}>
    {slides.map(([file, nameMr, nameEn], i) => (i === current || i === previous) &&
      <img key={file} className={'cinematic-image ' + (i === current ? 'is-current' : 'is-previous')}
        src={MEDIA_MANIFEST.udyam.heroSlides[file]} alt={i === current ? (mr ? nameMr : nameEn) : ''}
        aria-hidden={i !== current} fetchPriority={i === 0 ? 'high' : 'auto'}/>)}
    <div className="cinematic-caption">{slides[current][mr ? 1 : 2]}</div>
  </div>;
}
