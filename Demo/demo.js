const page = (id, group, title, route, subtitle, features, kind = 'cards') => ({
  id, group, title, route, subtitle, features, kind,
});

const pages = [
  page('home', 'मुख्यपृष्ठ', 'मुख्यपृष्ठ', '/', 'ग्रामपंचायत मौजे नेज-शिवपुरी — प्रस्तावित नागरिक पोर्टल', ['स्वागत आणि फोटो स्लाइडर', 'गावाची मुख्य आकडेवारी', 'नागरिक सेवांचे झटपट दुवे', 'विकासकामे आणि योजना', 'कार्यक्रम आणि फोटो गॅलरी', 'गावाची ओळख आणि नकाशा', 'पदाधिकारी आणि शासकीय दुवे', 'आपत्कालीन संपर्क'], 'home'),
  page('about', 'गावाविषयी', 'गावाची ओळख', '/about', 'गाव आणि ग्रामपंचायतीची मूलभूत माहिती', ['गावाची ओळख कार्ड', 'तालुका, जिल्हा आणि पिनकोड', 'स्थापना आणि स्थानिक निर्देशांक', 'भौगोलिक माहिती तक्ता'], 'profile'),
  page('history', 'गावाविषयी', 'गावाचा इतिहास', '/history', 'गावाचा इतिहास आणि संदर्भ', ['इतिहास मजकूर विभाग', 'जुन्या/स्थानिक छायाचित्रासाठी जागा', 'संदर्भ किंवा नोंदींची जागा'], 'article'),
  page('census', 'गावाविषयी', 'जनगणना व आकडेवारी', '/census', 'आकडेवारी तक्ता आणि chart मांडणी', ['मुख्य आकडेवारी तक्ता', 'स्त्री-पुरुष लोकसंख्या chart', 'साक्षरता chart', 'वर्ष/स्रोताची नोंद'], 'charts'),
  page('map', 'गावाविषयी', 'गावाचा नकाशा', '/map', 'गावाचे भौगोलिक स्थान आणि नकाशा', ['मोठा नकाशा placeholder', 'नकाशा पूर्ण स्क्रीन बटण', 'बाह्य नकाशा दुवा'], 'map'),
  page('pride', 'गावाविषयी', 'गावाचा अभिमान', '/pride', 'गावातील गौरवशाली व्यक्ती आणि योगदान', ['सैनिक/माजी सैनिक कार्ड्स', 'गुणवंत विद्यार्थी कार्ड्स', 'गौरवशाली व्यक्तिमत्त्व कार्ड्स'], 'people'),
  page('gallery', 'गावाविषयी', 'फोटो गॅलरी', '/gallery', 'वर्ष, प्रकार आणि अल्बमनुसार छायाचित्रे', ['वर्ष निवड tabs', 'गाव/शेती/शिक्षण/कामे/कार्यक्रम filters', 'फोटो slider', 'अल्बम कार्ड्स आणि मोठा फोटो dialog'], 'gallery'),
  page('officials', 'ग्रामपंचायत', 'पदाधिकारी', '/gp/officials', 'पदाधिकारी आणि संपर्क माहिती', ['पदनिहाय profile cards', 'नाव व संपर्क माहिती', 'पडताळणी स्थितीसाठी जागा'], 'people'),
  page('members', 'ग्रामपंचायत', 'ग्रामपंचायत सदस्य', '/gp/members', 'सदस्य आणि प्रभागांची माहिती', ['सदस्य कार्ड्स', 'प्रभाग क्रमांक/माहिती', 'संपर्क किंवा भूमिका'], 'people'),
  page('staff', 'ग्रामपंचायत', 'कर्मचारी', '/gp/staff', 'कार्यालयीन कर्मचारी आणि जबाबदाऱ्या', ['कर्मचारी profile cards', 'पद आणि विभाग', 'संपर्क तपशील'], 'people'),
  page('gram-sabha', 'ग्रामपंचायत', 'ग्रामसभा', '/gram-sabha', 'ग्रामसभेचे कामकाज आणि नागरिकांसाठी माहिती', ['ग्रामसभा परिचय', 'बैठक/सूचना विभाग', 'ठराव किंवा कागदपत्रांसाठी जागा'], 'article'),
  page('committees', 'ग्रामपंचायत', 'समित्या', '/gp/committees', 'समित्या, जबाबदाऱ्या आणि बैठक वेळापत्रक', ['समिती कार्ड्स', 'जबाबदारी', 'बैठकीचे वेळापत्रक'], 'cards'),
  page('services', 'नागरिक सेवा', 'दाखले व प्रमाणपत्रे', '/services', 'दाखल्यांची माहिती, संबंधित कार्यालय आणि अर्जाची दिशा', ['जन्म प्रमाणपत्र', 'मृत्यू प्रमाणपत्र', 'विवाह नोंदणी प्रमाणपत्र', 'रहिवासी प्रमाणपत्र / स्थानिक रहिवास नोंद', 'व्यवसाय परवाना / आस्थापना नोंद', 'मालमत्ता कर आकारणी उतारा', 'बांधकाम परवानगी अर्ज', 'थकबाकी नसल्याचे प्रमाणपत्र', 'निराधार योजनेसाठी वयाचा पुरावा', 'BPL स्थिती / नोंद', 'डिजिटल ७/१२ उतारा', 'डिजिटल ८-अ उतारा', 'डिजिटल प्रॉपर्टी कार्ड', 'मालमत्ता हस्तांतरण / कर नोंद बदल अर्ज', 'अर्ज मागोवा'], 'service-list'),
  page('certificate-detail', 'नागरिक सेवा', 'प्रमाणपत्र तपशील', '/services/certificates/:type', 'प्रमाणपत्र निवडून पात्रता, कागदपत्रे व प्रक्रिया पाहा', ['दाखला निवड tabs', 'संबंधित प्राधिकरण', 'पात्रता आणि कागदपत्रे', 'अर्ज प्रक्रिया आणि शुल्क नोंद', 'शासकीय पोर्टल दुवा'], 'certificate'),
  page('rti', 'नागरिक सेवा', 'माहितीचा अधिकार', '/rti', 'माहिती मागण्याची प्रक्रिया आणि अधिकृत RTI दुवे', ['RTI परिचय आणि कोणती नोंद मागता येते', 'PIO कडे अर्ज करण्याची पावले', 'उत्तराची साधारण मुदत व अपील', 'महाराष्ट्र व केंद्र शासनाची अधिकृत पोर्टल्स', 'गोपनीयता आणि अर्जापूर्वी पडताळणी सूचना'], 'rti'),
  page('tax', 'नागरिक सेवा', 'घरपट्टी व पाणीपट्टी', '/services/tax', 'कर भरणा माहिती आणि QR जागा', ['महत्त्वाची सूचना', 'घरपट्टी QR placeholder', 'पाणीपट्टी QR placeholder', 'पावती/कार्यालय संपर्क सूचना', 'कर नियमांची माहिती'], 'tax'),
  page('forms', 'नागरिक सेवा', 'अर्ज नमुना केंद्र', '/services/forms', 'अर्ज नमुने शोधा, विभागानुसार फिल्टर करा', ['नावाने शोध', 'ग्रामपंचायत/पाणी/कर विभाग filters', 'अर्ज कार्ड: उद्देश, कागदपत्रे, सादर कुठे करायचा', 'Print/PDF placeholder action'], 'forms'),
  page('tracking', 'नागरिक सेवा', 'अर्जाचा मागोवा', '/services/track', 'अर्ज क्रमांक वापरून सद्यस्थिती तपासा', ['अर्ज क्रमांक input', 'स्थिती badge', 'अर्ज प्रकार आणि दिनांक', 'सद्यस्थिती/कार्यालयीन नोंद'], 'tracking'),
  page('schemes', 'योजना', 'शासकीय योजना', '/schemes', 'केंद्र, राज्य आणि जिल्हा योजनांची यादी', ['योजना शोध', 'स्तरानुसार filter', 'योजना कार्ड्स आणि विभाग', 'तपशील पानाकडे दुवा'], 'schemes'),
  page('scheme-detail', 'योजना', 'योजना तपशील', '/schemes/:id', 'योजनेचे लाभ आणि अर्ज मार्गदर्शन', ['योजनेचे नाव आणि स्थिती', 'संबंधित विभाग', 'पात्रता, लाभ आणि कागदपत्रे', 'अधिकृत पोर्टल दुवा'], 'scheme-detail'),
  page('schools', 'गावातील सुविधा', 'शाळा व शिक्षण', '/facilities/schools', 'गावातील शाळांची नोंद', ['शाळेचे नाव', 'व्यवस्थापन प्रकार', 'पडताळणी स्थिती', 'अतिरिक्त सूचना'], 'table'),
  page('health', 'गावातील सुविधा', 'आरोग्य सुविधा', '/facilities/health', 'आरोग्य सेवा आणि उपलब्ध सुविधांची नोंद', ['आरोग्य सेवा तक्ता', 'सुविधा आणि नोंदी', 'संपर्क/वेळेसाठी जागा'], 'table'),
  page('water', 'गावातील सुविधा', 'पाणी व पायाभूत सुविधा', '/facilities/water', 'पाणीपुरवठा आणि संबंधित पायाभूत माहिती', ['पाणी सुविधा तक्ता', 'स्रोत/नोंदी', 'देखभाल किंवा वेळापत्रक सूचना'], 'table'),
  page('sanitation', 'गावातील सुविधा', 'स्वच्छता व कचरा व्यवस्थापन', '/facilities/sanitation', 'स्वच्छता सेवा आणि गावातील उपक्रम', ['स्वच्छता नोंदी', 'कचरा व्यवस्थापन माहिती', 'नागरिक सूचना cards'], 'cards'),
  page('temples', 'गावातील सुविधा', 'धार्मिक स्थळे', '/facilities/temples', 'गावातील मंदिर आणि धार्मिक स्थळांची माहिती', ['स्थळाचे नाव व फोटो जागा', 'संक्षिप्त माहिती', 'स्थळनिहाय cards'], 'places'),
  page('other-facilities', 'गावातील सुविधा', 'इतर सुविधा', '/facilities/other', 'गावातील इतर सार्वजनिक सुविधांची नोंद', ['सुविधा वर्गवारी', 'उपलब्ध सेवा आणि ठिकाण', 'संपर्क/अधिक माहितीसाठी जागा'], 'cards'),
  page('farmers', 'गावातील सुविधा', 'शेतकरी माहिती', '/farmers', 'हवामान, बाजार आणि शेती मार्गदर्शन', ['हवामान कार्ड', 'सात दिवसांचा अंदाज पट्टा', 'बाजार माहिती बाह्य दुवा', 'शेती मार्गदर्शन व योजना दुवे'], 'farmers'),
  page('notices', 'सूचना', 'सूचना व परिपत्रके', '/notices', 'सूचना यादीसाठी प्रस्तावित रचना', ['दिनांक आणि विषय', 'सूचना प्रकार', 'Reference/विभाग', 'PDF डाउनलोड placeholder'], 'notices'),
  page('works', 'विकासकामे', 'विकासकामे', '/works', 'कामांची स्थितीनुसार यादी', ['सर्व/सुरू/पूर्ण/प्रस्तावित filters', 'काम कार्ड: प्रभाग, स्थिती आणि फोटो', 'तपशील पानाकडे दुवा'], 'works'),
  page('work-detail', 'विकासकामे', 'कामाचा तपशील', '/works/:id', 'निवडलेल्या कामाची माहिती', ['कामाचे नाव आणि स्थिती', 'प्रभाग व योजनेचे नाव', 'अंदाजपत्रक', 'कालावधी आणि प्रगती'], 'work-detail'),
  page('library', 'डिजिटल ग्रंथालय', 'डिजिटल ग्रंथालय', '/library', 'पुस्तकांची वर्गवारी, शोध आणि वाचनाचा साचा', ['ग्रामविकास/शेती/शिक्षण/संस्कृती categories', 'पुस्तक/लेखक शोध', 'पुस्तक कार्ड आणि तपशील', 'वाचा/डाउनलोड बटणे व reader placeholder'], 'library'),
  page('events', 'कार्यक्रम', 'कार्यक्रम व उपक्रम', '/events', 'कार्यक्रमांची तारीख आणि ठिकाण', ['कार्यक्रम कार्ड्स', 'दिनांक आणि ठिकाण', 'नमुना/अधिकृत content badge'], 'events'),
  page('contact', 'संपर्क', 'संपर्क आणि कार्यालयीन माहिती', '/contact', 'पत्ता, कार्यालयीन वेळ आणि आपत्कालीन संपर्क', ['ग्रामपंचायत पत्ता कार्ड', 'कार्यालयीन वेळ कार्ड', 'आपत्कालीन क्रमांक cards', 'नकाशा/दिशा placeholder'], 'contact'),
  page('maintenance', 'System पृष्ठे', 'देखभाल पृष्ठ', '/maintenance', 'सेवा तात्पुरती उपलब्ध नसल्यास दिसणारा नमुना', ['स्थिती संदेश', 'मुख्यपृष्ठाकडे परत बटण'], 'system'),
  page('server-error', 'System पृष्ठे', 'Server Error पृष्ठ', '/error', 'त्रुटी आल्यास दिसणारा नमुना', ['त्रुटी संदेशासाठी जागा', 'पुन्हा प्रयत्न/मुख्यपृष्ठ दुवे'], 'system'),
  page('not-found', 'System पृष्ठे', '404 पृष्ठ', '*', 'न सापडलेल्या पानासाठी नमुना', ['पान सापडले नाही संदेश', 'मुख्यपृष्ठाकडे परत बटण'], 'system'),
];

const menuGroups = [
  { title: 'गावाविषयी', ids: ['about', 'history', 'census', 'map', 'pride', 'gallery'] },
  { title: 'ग्रामपंचायत', ids: ['officials', 'members', 'staff', 'gram-sabha', 'committees'] },
  { title: 'नागरिक सेवा', ids: ['services', 'tax', 'forms', 'rti'] },
  { title: 'गावातील सुविधा', ids: ['schools', 'health', 'water', 'sanitation', 'temples', 'other-facilities', 'farmers', 'library'] },
];
const simpleNav = ['home', 'schemes', 'notices', 'works', 'contact'];
const select = document.querySelector('#screen-picker');
const device = document.querySelector('#preview-device');
const frame = document.querySelector('#site-frame');
let currentView = 'desktop';
let mobileMenuOpen = false;

function esc(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
function byId(id) { return pages.find((item) => item.id === id) || pages[0]; }

function fillPicker() {
  const groups = [...new Set(pages.map((item) => item.group))];
  select.innerHTML = groups.map((group) => {
    const options = pages.filter((item) => item.group === group).map((item) => `<option value="${esc(item.id)}">${esc(item.title)} — ${esc(item.route)}</option>`).join('');
    return `<optgroup label="${esc(group)}">${options}</optgroup>`;
  }).join('');
}

function navButton(id, className = '') {
  const target = byId(id);
  return `<button type="button" class="${className}" data-go="${esc(id)}">${esc(target.title)}</button>`;
}
function renderNav() {
  const groups = menuGroups.map((group) => `<details class="nav-group"><summary>${esc(group.title)}</summary><div class="nav-drop">${group.ids.map((id) => navButton(id)).join('')}</div></details>`).join('');
  const plain = simpleNav.map((id) => navButton(id, id === 'home' ? 'nav-home' : 'nav-simple')).join('');
  return `<nav class="main-nav" aria-label="मुख्य मेनू">${plain}${groups}</nav>`;
}
function renderMobileMenu() {
  const ids = [...simpleNav, ...menuGroups.flatMap((group) => group.ids)];
  const unique = [...new Set(ids)];
  return `<div class="mobile-drawer ${mobileMenuOpen ? 'open' : ''}">${unique.map((id) => navButton(id)).join('')}</div>`;
}
function header() {
  return `<header class="wire-header">
    <div class="logo-cluster"><div class="logo-box">LOGO</div><div class="logo-box">चिन्ह</div></div>
    <div class="brand-title"><h1>ग्रामपंचायत मौजे नेज-शिवपुरी</h1><p>ता. हातकणंगले · जिल्हा कोल्हापूर · [पत्ता placeholder]</p></div>
    <div class="logo-cluster right-marks"><div class="logo-box">शासन</div><div class="logo-box">जि.प.</div></div>
    <button class="mobile-nav-toggle" type="button" data-action="mobile-menu">☰ मेनू</button>
  </header>
  ${renderNav()}
  ${renderMobileMenu()}
  <div class="wire-tools"><span class="tool-placeholder">⌕ शोध</span><button type="button" class="wire-button primary tax-shortcut" data-go="tax">₹ कर भरा</button><span class="tool-placeholder">मराठी ▾</span><span class="tool-placeholder">Admin</span></div>
  <div class="ticker-placeholder">[ बातमी/सूचना ticker placeholder ] &nbsp;&nbsp; ──────────────────────────── &nbsp;&nbsp; [ ताजी माहिती placeholder ]</div>`;
}
function footer() {
  return `<footer class="wire-footer">
    <div><h4>ग्रामपंचायत संपर्क</h4><p>[पत्ता placeholder]</p><p>[कार्यालयीन वेळ]</p><p>[फोन / ईमेल]</p></div>
    <div><h4>उपयोगी दुवे</h4><ul><li>नागरिक सेवा</li><li>शासकीय योजना</li><li>सूचना</li><li>डिजिटल ग्रंथालय</li></ul></div>
    <div><h4>धोरणे आणि प्रवेश</h4><ul><li>गोपनीयता धोरण</li><li>अटी व शर्ती</li><li>Accessibility statement</li></ul></div>
    <div><h4>इतर माहिती</h4><p>[Social media links]</p><p>अ- &nbsp; अ &nbsp; अ+</p><p>[Visitor count placeholder]</p></div>
  </footer>`;
}
function section(title, inner, extra = '') {
  return `<section class="wire-section"><div class="section-head"><h3>${esc(title)}</h3><span>${extra || '[ विभाग ]'}</span></div>${inner}</section>`;
}
function cards(items, columns = 3) {
  return `<div class="wire-grid cols-${columns}">${items.map((item, i) => `<article class="wire-card"><span class="wire-icon">${esc(item.icon || `0${i + 1}`)}</span><h4>${esc(item.title || item)}</h4><p>${esc(item.note || '[मजकूर / माहिती placeholder]')}</p>${item.action ? `<button type="button" class="wire-button">${esc(item.action)}</button>` : ''}</article>`).join('')}</div>`;
}
function skeleton(lines = 3) {
  return `<div class="skeleton-lines">${Array.from({ length: lines }, () => '<i></i>').join('')}</div>`;
}
function table(columns = ['विभाग', 'माहिती', 'स्थिती'], count = 4) {
  const head = columns.map((x) => `<th>${esc(x)}</th>`).join('');
  const row = `<tr>${columns.map(() => '<td>[माहिती placeholder]</td>').join('')}</tr>`;
  return `<div class="table-scroll"><table class="wire-table"><thead><tr>${head}</tr></thead><tbody>${Array.from({ length: count }, () => row).join('')}</tbody></table></div>`;
}
function featureCards(items) {
  return cards(items.map((title, i) => ({ title, icon: `0${i + 1}`, note: '[नमुना मजकूर / डेटा placeholder]', action: 'तपशील पहा →' })), 3);
}
function homeBody() {
  const services = ['दाखले व प्रमाणपत्रे', 'रहिवासी दाखला', 'घरपट्टी / पाणीपट्टी', 'अर्ज व PDF केंद्र', 'ग्रामसभा', 'पाणी सुविधा', 'इतर दाखले'];
  return `<div class="home-hero"><div><p class="demo-badge">ग्रामपंचायत पोर्टल</p><h2>[गावाचे स्वागत व मुख्य संदेश]</h2><p class="demo-note">[गावाचा परिचय — 1 ते 2 ओळी placeholder]</p><button class="wire-button primary">गावाची माहिती पहा</button></div><div class="placeholder-image hero wire-slider"><div><strong>[ PHOTO 1 / 4 ]</strong><br><span>[मुखपृष्ठ स्लाइड फोटो]</span></div><div class="slider-dots">●　○　○　○</div><small>४ फोटो · स्वयंचलित स्लाइड · मोबाइल swipe</small></div></div>
    ${section('गावाची झटपट आकडेवारी', `<div class="stats-row">${[['लोकसंख्या','४,१४१'],['कुटुंबे','८४३'],['साक्षरता','८७.२%'],['क्षेत्रफळ','९६२ हे.']].map(([x,v]) => `<div class="stat-box"><span>${x}</span><strong>${v}</strong></div>`).join('')}</div>`)}
    ${section('नागरिक सेवा', cards(services.map((x, i) => ({ title: x, icon: `S${i + 1}`, note: '[सेवा वर्णन placeholder]', action: 'सेवा उघडा →' })), 4), 'झटपट दुवे')}
    ${section('विकासकामे', cards(['कामाचे कार्ड 1', 'कामाचे कार्ड 2', 'कामाचे कार्ड 3'].map((x) => ({ title: x, note: '[प्रभाग · स्थिती · छायाचित्र placeholder]', action: 'संपूर्ण यादी →' })), 3))}
    ${section('शासकीय योजना', cards(['योजना कार्ड 1', 'योजना कार्ड 2'].map((x) => ({ title: x, note: '[लाभ / पात्रता placeholder]', action: 'सर्व योजना →' })), 2))}
    ${section('कार्यक्रम आणि उपक्रम', cards(['कार्यक्रम कार्ड 1', 'कार्यक्रम कार्ड 2'].map((x) => ({ title: x, note: '[दिनांक · ठिकाण placeholder]' })), 2))}
    ${section('गॅलरी', '<div class="placeholder-image">[ PHOTO ALBUM CARDS / IMAGE STRIP ]</div>')}
    ${section('गावाची ओळख आणि नकाशा', `<div class="wire-grid cols-2"><div>${table(['गावाची माहिती', 'मूल्य'], 4)}</div><div class="placeholder-map">[ MAP PLACEHOLDER ]</div></div>`)}
    ${section('पदाधिकारी आणि शासकीय दुवे', featureCards(['पदाधिकारी कार्ड 1', 'पदाधिकारी कार्ड 2', 'पदाधिकारी कार्ड 3']))}
    ${section('आपत्कालीन संपर्क', cards(['पोलीस', 'रुग्णवाहिका', 'अग्निशमन', 'इतर संपर्क'].map((x) => ({ title: x, note: '[फोन नंबर placeholder]' })), 4))}`;
}
function certificateTabs() {
  return `<div class="tab-row">${['जन्म', 'मृत्यू', 'रहिवासी', 'विवाह नोंदणी', 'इतर'].map((x, i) => `<span class="tab-placeholder ${i === 0 ? 'active' : ''}">${x}</span>`).join('')}</div>`;
}
function renderKind(item) {
  if (item.kind === 'home') return homeBody();
  if (item.kind === 'table') return section('माहिती तक्ता', table(['नाव / सुविधा', 'नोंद / तपशील', 'पडताळणी'], 5));
  if (item.kind === 'charts') return `${section('जनगणना तक्ता', table(['सूचकांक', 'माहिती'], 7))}${section('Charts', '<div class="wire-grid cols-2"><div class="placeholder-chart">[ PIE CHART — लोकसंख्या ]</div><div class="placeholder-chart">[ PIE CHART — साक्षरता ]</div></div>')}`;
  if (item.kind === 'map') return section('गावाचा नकाशा', '<div class="placeholder-map">[ MAP EMBED PLACEHOLDER ]</div><p class="demo-note">[पूर्ण स्क्रीन] &nbsp; [नकाशात उघडा]</p>');
  if (item.kind === 'article') return `${section('मुख्य माहिती', '<div class="wire-grid cols-2"><div class="wire-card">[मजकूर परिच्छेद placeholder]<br><br>[मजकूर placeholder]</div><div class="placeholder-image">[PHOTO PLACEHOLDER]</div></div>')}${section('संबंधित माहिती', featureCards(item.features.slice(1)))}`;
  if (item.kind === 'people' || item.kind === 'places') return section('माहिती कार्ड्स', cards(item.features.map((x) => ({ title: x, note: '[नाव · भूमिका · छोटा परिचय placeholder]' })), 3));
  if (item.kind === 'gallery') return `${section('वर्ष निवड', '<div class="tab-row">2026　 2025　 2024　 2023　 2022</div>')}${section('श्रेणी', '<div class="tab-row">सर्व　 गाव　 शेती　 शिक्षण　 कामे　 कार्यक्रम</div>')}${section('फोटो स्लाइडर', '<div class="placeholder-image hero">[ PHOTO SLIDER PLACEHOLDER ]</div>')}${section('अल्बम', cards(['अल्बम 1', 'अल्बम 2', 'अल्बम 3', 'अल्बम 4'].map((x) => ({ title: x, note: '[दिनांक · ठिकाण · फोटो संख्या]' })), 4))}`;
  if (item.kind === 'service-list') return section('दाखले आणि सेवा कार्ड्स', cards(item.features.map((x) => ({ title: x, note: x === 'अर्ज मागोवा' ? 'अर्ज क्रमांक वापरून सद्यस्थिती तपासा' : '[संबंधित प्राधिकरण · पात्रता / पुढील पायरी]', action: x === 'अर्ज मागोवा' ? 'मागोवा घ्या →' : 'माहिती पहा →' })), 3));
  if (item.kind === 'certificate') return `${section('दाखला निवडा', certificateTabs())}${section('प्राधिकरण आणि पात्रता', cards(['दाखला देणारे कार्यालय', 'पात्रता', 'आवश्यक कागदपत्रे', 'अर्ज प्रक्रिया', 'शुल्काची नोंद'].map((x) => ({ title: x, note: '[तपशील placeholder]' })), 2))}<div class="tab-row"><button class="wire-button primary">शासकीय पोर्टल उघडा ↗</button><button class="wire-button">अर्ज नमुने</button></div>`;
  if (item.kind === 'tax') return `${section('कर भरण्यासाठी QR', `<div class="wire-grid cols-2">${['घरपट्टी भरणा','पाणीपट्टी भरणा'].map((x) => `<article class="wire-card tax-card"><h4>${x}</h4><div class="placeholder-qr">[ QR CODE ]</div><p>QR स्कॅन करून देयक भरा</p><button class="wire-button primary">QR स्कॅन करा</button><p class="demo-note">अधिकृत पावतीसाठी ग्रामपंचायत कार्यालयाशी संपर्क साधा</p><small>फोन: [कार्यालयाचा क्रमांक]</small></article>`).join('')}</div>`) }${section('कर भरणा सूचना', '<div class="wire-card">[QR द्वारे बाह्य पेमेंट · वेबसाइटमध्ये payment gateway नाही · लागू नियम / पावती सूचना]</div>')}`;
  if (item.kind === 'water') return `${section('नवीन जोडणी माहिती', cards(['सेवेची माहिती', 'वेळापत्रक / सूचना'].map((x) => ({ title: x, note: '[माहिती placeholder]', action: 'अर्ज नमुना' })), 2))}${section('पाणी पायाभूत सुविधा', table(['सुविधा', 'नोंद'], 4))}`;
  if (item.kind === 'forms') return `${section('अर्ज शोधा आणि विभाग निवडा', '<div class="wire-grid cols-2"><label class="form-field">नावाने शोध<span class="input-placeholder">[अर्जाचे नाव टाइप करा]</span></label><label class="form-field">विभाग<span class="input-placeholder">[सर्व · ग्रामपंचायत · पाणी · कर · जमीन]</span></label></div><div class="tab-row">सर्व अर्ज　 स्वयंघोषणापत्रे　 ग्रामपंचायत　 पाणी　 कर　 जमीन</div><p class="demo-note">एकूण २५ अर्ज · सुरुवातीला ८ कार्ड्स · आणखी अर्ज दाखवा</p>')}${section('अर्ज व PDF डाउनलोड', `<div class="wire-grid cols-2">${[['कोणत्याही योजनेचा लाभ न घेतल्याचे स्वयंघोषणापत्र','120.0 KB'],['रहिवाशी दाखल्यासाठी स्वयंघोषणापत्र','174.4 KB'],['विधवा असल्याबाबत स्वयंघोषणापत्र','118.8 KB'],['विभक्त कुटुंब असल्यास स्वयंघोषणापत्र','133.1 KB'],['हयात असल्याबाबत स्वयंघोषणापत्र','114.4 KB'],['नवीन नळजोडणी व दुरुस्ती अर्ज','PDF उपलब्ध नाही · कार्यालयात विचारा'],['जन्म नोंदणी / प्रमाणपत्र अर्ज','PDF/अधिकृत सेवा तपासा'],['मालमत्ता कर आकारणी उतारा अर्ज','PDF/कार्यालयीन अर्ज']].map(([title,size]) => `<article class="wire-card download-card"><span class="wire-icon">PDF</span><h4>${title}</h4><p>अर्ज नमुना · डाउनलोड करून प्रिंट करा</p><small>${size} · ${size.includes('KB') ? '१ पान' : 'ऑनलाइन / कार्यालयीन माहिती'}</small><button class="wire-button primary">↓ PDF डाउनलोड</button></article>`).join('')}</div><div class="tab-row"><button class="wire-button">आणखी अर्ज दाखवा</button></div>`)}`;
  if (item.kind === 'rti') return `${section('माहिती अधिकार मार्गदर्शन', cards(['माहिती अधिकार म्हणजे काय?', 'कोणती नोंद मागता येते?', 'PIO कडे अर्ज कसा करावा?', 'उत्तराची मुदत व अपील'].map((x) => ({ title: x, note: '[सोप्या भाषेतील नागरिक मार्गदर्शन]' })), 2))}${section('अधिकृत RTI पोर्टल्स', cards(['महाराष्ट्र RTI Online','महाराष्ट्र RTI माहिती व PIO निर्देशिका','केंद्र शासन RTI Online'].map((x) => ({ title: x, note: '[अधिकृत शासन पोर्टल दुवा ↗]', action: 'अधिकृत दुवा उघडा' })), 3))}${section('महत्त्वाची सूचना', '<div class="wire-card">[PIO / कार्यालय / शुल्क / online availability अर्ज करण्यापूर्वी पडताळा]</div>')}`;
  if (item.kind === 'complaint') return `${section('तक्रार अर्ज', `<div class="wire-grid cols-2">${['पूर्ण नाव', 'मोबाइल क्रमांक', 'ईमेल', 'तक्रार प्रकार', 'प्रभाग', 'ठिकाण'].map((x) => `<label class="form-field">${x}<span class="input-placeholder">[इनपुट field]</span></label>`).join('')}</div><label class="form-field">तक्रारीचा तपशील<span class="input-placeholder" style="min-height:90px">[Text area]</span></label><label class="form-field">फोटो/PDF जोडा<span class="input-placeholder">[File attachment]</span></label><button class="wire-button primary">तक्रार सादर करा</button>`)}`;
  if (item.kind === 'tracking') return section('अर्ज क्रमांकाने शोधा', `<div class="wire-grid cols-2"><label class="form-field">अर्ज क्रमांक<span class="input-placeholder">[NEJ-XXX-000]</span></label><button class="wire-button primary">स्थिती तपासा</button></div><div class="wire-card"><h4>[स्थिती परिणाम placeholder]</h4><p>[अर्ज प्रकार · दिनांक · अधिकारी · पुढील नोंद]</p></div>`);
  if (item.kind === 'schemes') return `${section('योजना शोधा आणि शासन स्तर निवडा', '<div class="wire-grid cols-2"><span class="input-placeholder">[योजना / विभाग शोध]</span><span class="input-placeholder">[केंद्र शासन · महाराष्ट्र शासन · जिल्हा परिषद / पंचायत समिती]</span></div><div class="tab-row">सर्व　 केंद्र शासन　 महाराष्ट्र शासन　 जिल्हा परिषद / पंचायत समिती</div>')}${section('शासकीय योजना कार्ड्स', cards(['प्रधानमंत्री किसान सन्मान निधी (PM-KISAN)','आयुष्मान भारत – प्रधानमंत्री जन आरोग्य योजना','प्रधानमंत्री मातृ वंदना योजना','शबरी आदिवासी घरकुल योजना','रमाई आवास योजना (ग्रामीण)','लेक लाडकी योजना','मुख्यमंत्री माझी लाडकी बहीण योजना','स्वच्छ भारत मिशन (ग्रामीण)','प्रधानमंत्री कृषी सिंचन योजना','राष्ट्रीय अन्न सुरक्षा अभियान','शेतकरी अपघात विमा योजना','मेरी माटी मेरा देश','१५ वा वित्त आयोग अनुदान'].map((x) => ({ title: x, note: '[शासन स्तर · विभाग · संक्षिप्त पात्रता]', action: 'सविस्तर माहिती →' })), 2))}`;
  if (item.kind === 'scheme-detail') return `${section('योजना ओळख', '<div class="wire-card"><h4>[योजनेचे नाव]</h4><p>[विभाग · स्थिती · शेवटचे अद्यतन]</p></div>')}${section('योजना तपशील', cards(['पात्रता', 'लाभ', 'आवश्यक कागदपत्रे', 'गोपनीयता / सूचना'].map((x) => ({ title: x, note: '[मजकूर placeholder]' })), 2))}<button class="wire-button primary">अधिकृत पोर्टल ↗</button>`;
  if (item.kind === 'farmers') return `${section('हवामान', cards(['तापमान', 'आर्द्रता', 'वाऱ्याचा वेग'].map((x) => ({ title: x, note: '[हवामान मूल्य placeholder]' })), 3))}${section('सात दिवसांचा अंदाज', table(['दिनांक', 'किमान', 'कमाल', 'पाऊस'], 7))}${section('शेतकरी दुवे', featureCards(['बाजारभाव माहिती', 'शेती मार्गदर्शन', 'शासकीय योजना']))}`;
  if (item.kind === 'notices') return `${section('सूचना filters', '<div class="tab-row">सर्व　 सूचना　 परिपत्रक　 अर्ज नमुना　 संग्रहित</div>')}${section('सूचना यादी', table(['दिनांक', 'विषय / Reference', 'प्रकार', 'PDF'], 5))}`;
  if (item.kind === 'works') return `${section('कामांची स्थिती', '<div class="tab-row">सर्व　 सुरू　 पूर्ण　 प्रस्तावित</div>')}${section('काम कार्ड्स', cards(['काम 1', 'काम 2', 'काम 3'].map((x) => ({ title: x, note: '[प्रभाग · स्थिती · फोटो placeholder]', action: 'तपशील →' })), 3))}`;
  if (item.kind === 'work-detail') return `${section('कामाचे छायाचित्र', '<div class="placeholder-image">[WORK PHOTO PLACEHOLDER]</div>')}${section('कामाची माहिती', cards(['प्रभाग', 'योजना', 'अंदाजपत्रक', 'कालावधी', 'प्रगती'].map((x) => ({ title: x, note: '[तपशील placeholder]' })), 3))}`;
  if (item.kind === 'library') return `${section('वर्गवारी व शोध', '<div class="tab-row">सर्व पुस्तके　 ग्रामविकास　 शेती　 शिक्षण　 संस्कृती</div><span class="input-placeholder">[पुस्तक / लेखक शोध]</span>')}${section('पुस्तक कार्ड्स', cards(['पुस्तक 1', 'पुस्तक 2', 'पुस्तक 3', 'पुस्तक 4', 'पुस्तक 5', 'पुस्तक 6'].map((x) => ({ title: x, note: '[लेखक · पृष्ठे · सारांश]', action: 'वाचा　 डाउनलोड' })), 3))}${section('Reader', '<div class="placeholder-image">[PDF READER PLACEHOLDER]</div>')}`;
  if (item.kind === 'events') return section('कार्यक्रम कार्ड्स', cards(['कार्यक्रम 1', 'कार्यक्रम 2', 'कार्यक्रम 3'].map((x) => ({ title: x, note: '[तारीख · ठिकाण · छोटा तपशील]' })), 2));
  if (item.kind === 'contact') return `${section('पत्ता आणि वेळ', cards(['ग्रामपंचायत पत्ता', 'कार्यालयीन वेळ'].map((x) => ({ title: x, note: '[माहिती placeholder]' })), 2))}${section('आपत्कालीन संपर्क', cards(['पोलीस', 'रुग्णवाहिका', 'अग्निशमन', 'इतर'].map((x) => ({ title: x, note: '[फोन क्रमांक placeholder]' })), 4))}${section('नकाशा', '<div class="placeholder-map">[MAP PLACEHOLDER]</div>')}`;
  if (item.kind === 'login') return section('Login form', `<div class="wire-grid cols-2"><label class="form-field">भूमिका निवडा<span class="input-placeholder">[Dropdown]</span></label><span></span><label class="form-field">वापरकर्तानाव<span class="input-placeholder">[Input]</span></label><label class="form-field">पासवर्ड<span class="input-placeholder">[Password]</span></label></div><button class="wire-button primary">लॉगिन</button>`);
  if (item.kind === 'dashboard') return `${section('Dashboard summary', cards(['सूचना', 'कामे', 'अर्ज', 'तक्रारी'].map((x) => ({ title: x, note: '[संख्या placeholder]' })), 4))}${section('व्यवस्थापन पॅनेल', featureCards(item.features))}`;
  if (item.kind === 'system') return section('System state', `<div class="wire-card"><h4>[${esc(item.title)} संदेश]</h4><p>[स्थिती / मदत मजकूर placeholder]</p><button class="wire-button">मुख्यपृष्ठाकडे परत</button></div>`);
  return section('पृष्ठ विभाग', featureCards(item.features));
}

function renderPage(item) {
  const routeStatus = item.route === 'route जोडलेला नाही' ? '<span class="demo-note">Menu/router मध्ये जोडायचे</span>' : '';
  return `${header()}<div class="breadcrumbs">मुख्यपृष्ठ　›　${esc(item.group)}　›　${esc(item.title)}</div>
    <main class="page-content"><div class="page-heading"><div><h2>${esc(item.title)}</h2><p>${esc(item.subtitle)}</p></div><div>${routeStatus}<span class="tool-placeholder">[भाषा]</span></div></div>${renderKind(item)}
    <section class="wire-section"><div class="section-head"><h3>या पानातील सबफीचर्स</h3><span>[सर्व placeholder]</span></div><ul class="feature-list">${item.features.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section></main>${footer()}`;
}

function setScreen(id) {
  const selected = byId(id);
  select.value = selected.id;
  frame.innerHTML = renderPage(selected);
  document.querySelector('#current-screen-title').textContent = selected.title;
  document.querySelector('#current-screen-size').textContent = currentView === 'desktop' ? 'Desktop layout · 1440px' : 'Mobile layout · 390px';
  document.title = `${selected.title} — GP Nej Wireframe`;
  window.history.replaceState(null, '', `#${selected.id}/${currentView}`);
  frame.scrollIntoView({ block: 'start', behavior: 'smooth' });
}

document.addEventListener('click', (event) => {
  const go = event.target.closest('[data-go]');
  if (go) {
    mobileMenuOpen = false;
    setScreen(go.dataset.go);
    return;
  }
  const action = event.target.closest('[data-action="mobile-menu"]');
  if (action) {
    mobileMenuOpen = !mobileMenuOpen;
    setScreen(select.value);
  }
});
select.addEventListener('change', () => setScreen(select.value));
document.querySelectorAll('.view-button').forEach((button) => {
  button.addEventListener('click', () => {
    currentView = button.dataset.view;
    document.querySelectorAll('.view-button').forEach((item) => item.classList.toggle('is-active', item === button));
    device.classList.toggle('mobile', currentView === 'mobile');
    device.classList.toggle('desktop', currentView === 'desktop');
    setScreen(select.value);
  });
});
fillPicker();
const initial = window.location.hash.match(/^#([^/]+)/)?.[1];
if (window.location.hash.endsWith('/mobile')) {
  currentView = 'mobile';
  device.classList.replace('desktop', 'mobile');
  document.querySelector('[data-view="desktop"]').classList.remove('is-active');
  document.querySelector('[data-view="mobile"]').classList.add('is-active');
}
setScreen(pages.some((item) => item.id === initial) ? initial : 'home');

