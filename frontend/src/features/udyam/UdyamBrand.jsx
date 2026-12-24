import './udyam-brand.css';
import { MEDIA_MANIFEST } from '../../config/mediaManifest';

export function UdyamTitle({ lang }) {
  return <div className="udyam-market-title">
    {lang === 'mr' ? 'नेज-शिवपुरी ग्रामपंचायत, स्वयंरोजगार उद्योग' : 'Nej-Shivpuri Gram Panchayat, Self-Employment Enterprise'}
  </div>;
}

export function UdyamBrand() {
  return <div className="udyam-hero-brand">
    <img src={MEDIA_MANIFEST.udyam.brandLogo} alt="" width="312" height="86"/>
  </div>;
}
