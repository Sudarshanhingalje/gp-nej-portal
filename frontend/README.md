# ग्रामपंचायत नेज (ता. हातकणंगले, जि. कोल्हापूर) — अधिकृत संकेतस्थळ (Frontend)

हे संकेतस्थळ महाराष्ट्र राज्यातील **ग्रामपंचायत नेज** (पिनकोड: ४१६११०, जनगणना कोड: ५६७२८८, LGD कोड: १७८६३८) साठी React, Vite आणि Tailwind CSS वापरून तयार केलेले व्यावसायिक, शासकीय दर्जाचे **Frontend-Only** पोर्टल आहे.

## प्रमुख वैशिष्ट्ये
- **त्रिभाषिक सुविधा:** मराठी (डिफॉल्ट), English आणि हिंदी (डेटा व UI सह संपूर्ण भाषांतर).
- **सुलभता (WCAG 2.2 AA):** Skip link, कीबोर्ड नेव्हिगेशन, अक्षर आकार नियंत्रण (`अ- / अ / अ+`), उच्च कॉन्ट्रास्ट मोड आणि `prefers-reduced-motion` सहाय्य.
- **API-सज्ज रचना:** सर्व डेटा `src/features/*/xxx.api.js` मधून TanStack Query द्वारे लोड होतो. भविष्यात Spring Boot / Spring Cloud Gateway API जोडण्यासाठी `.env` मधील `VITE_USE_MOCK=false` आणि `VITE_API_BASE_URL` बदलणे पुरेसे आहे.
- **सुरक्षितता:** DOMPurify सॅनिटायझेशन, Zod व्हॅलिडेशन, Content Security Policy (`public/_headers` आणि production build), तसेच पासवर्ड/टोकन साठवण नाही.

---

## १. स्थापना आणि चालवणे (Local Setup)

आवश्यकता: **Node.js 20+** आणि **npm 10+**

```bash
# १) डिपेंडन्सीज इन्स्टॉल करा
npm install

# २) डेव्हलपमेंट सर्व्हर सुरू करा
npm run dev

# ३) प्रोडक्शन बिल्ड तयार करा (dist/ फोल्डर तयार होईल)
npm run build

# ४) चाचण्या (Tests) व कोड तपासणी चालवा
npm test
npm run lint
```

---

## २. भाषा, डेटा आणि प्रतिमा कशा बदलाव्या?

- **UI मजकूर (मराठी / English / हिंदी):**
  `src/i18n/locales/mr/`, `src/i18n/locales/en/`, आणि `src/i18n/locales/hi/` मधील संबंधित JSON फाइल्स संपादित करा.
- **गावाची माहिती, जनगणना, पदाधिकारी, सुविधा, सूचना व कामे:**
  `src/data/` फोल्डरमधील अनुक्रमे `village.js`, `census.js`, `officials.js`, `facilities.js`, `notices.js` आणि `programs.js` फाइल्स अद्ययावत करा.
- **गावाची खरी छायाचित्रे व लोगो बदलणे:**
  1. तुमचे अधिकृत फोटो (WebP/JPG) `public/images/` फोल्डरमध्ये ठेवा.
  2. `src/data/media.js` मध्ये `src` व `alt` अद्ययावत करा आणि खरे फोटो जोडल्यानंतर `isSample: false` करा.
  3. अधिकृत शासन व ग्रामपंचायत लोगोसाठी `src/components/layout/Header.jsx` मधील `EmblemPlaceholder` बदलून `<img>` वापरा.

---

## ३. Cloudflare Pages वर होस्ट करण्याच्या पायऱ्या

1. हा प्रकल्प GitHub / GitLab रेपॉझिटरीमध्ये push करा.
2. [Cloudflare Dashboard](https://dash.cloudflare.com/) मध्ये **Workers & Pages → Create → Pages → Connect to Git** निवडा.
3. Build settings खालीलप्रमाणे ठेवा:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. **Environment variables (ऐच्छिक):**
   - `VITE_USE_MOCK` = `true` (सध्याच्या mock डेटासाठी; पुढे Spring Boot API आल्यावर `false` करा)
   - `VITE_API_BASE_URL` = तुमचा अधिकृत API पत्ता
5. **Deploy** वर क्लिक करा. `public/_headers` (सुरक्षा हेडर्स व CSP) आणि `public/_redirects` (SPA राउटिंग) आपोआप लागू होतील.


## Nej Udyam / नेज उद्यम

The page is available at `/nej-udyam`. Its layout follows the supplied demo ZIP.

- Edit Marathi and English copy, categories, service examples and listing data in
  `src/features/udyam/marketData.js`.
- Cards and the detail dialog are in `MarketCard.jsx` and `MarketDetail.jsx`.
- Reference styles are scoped in `src/features/udyam/market.css`.
- Local photos are in `public/images/udyam/reference/`.
- Listings currently represent demo examples. Replace them with approved seller
  information and update the demo labels and contact actions before publication.