import './udyam-brand.css';

export function UdyamTitle({ lang }) {
  return <div className="udyam-market-title">
    {lang === 'mr' ? 'नेज-शिवपुरी ग्रामपंचायत, स्वरोजगार योजना' : 'Nej-Shivpuri Gram Panchayat, Self-Employment Scheme'}
  </div>;
}

export function UdyamBrand() {
  return <div className="udyam-hero-brand">
    <img src="/images/udyam/nej-udyam-logo.png" alt="" width="312" height="86"/>
  </div>;
}
