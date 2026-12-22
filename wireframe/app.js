const NAV_TABS = [
  ['home', 'मुख्यपृष्ठ'],
  ['about', 'गावाविषयी ▾'],
  ['gp', 'ग्रामपंचायत ▾'],
  ['samruddha', 'समृद्ध अभियान'],
  ['services', 'नागरिक सेवा ▾'],
  ['rti', 'RTI'],
  ['schemes', 'योजना'],
  ['facilities', 'सुविधा ▾'],
  ['notices', 'सूचना'],
  ['works', 'विकासकामे'],
  ['udyam', 'नेज उद्यम'],
  ['contact', 'संपर्क'],
];

let currentPage = 'home';

function renderShell() {
  const select = document.getElementById('wf-page-select');
  select.innerHTML = Object.entries(window.WF_PAGES)
    .map(([k, v]) => `<option value="${k}" ${k === currentPage ? 'selected' : ''}>${v.label}</option>`)
    .join('');

  document.getElementById('wf-nav-links').innerHTML = NAV_TABS.map(
    ([id, label]) =>
      `<button class="wf-nav-item ${currentPage === id ? 'active' : ''}" onclick="goPage('${id}')">${label}</button>`
  ).join('');

  const page = window.WF_PAGES[currentPage] || window.WF_PAGES.home;
  document.getElementById('wf-main').innerHTML = page.render();
}

window.goPage = (pageId) => {
  currentPage = pageId;
  renderShell();
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

window.setDevice = (mode) => {
  const canvas = document.getElementById('wf-canvas');
  const dBtn = document.getElementById('btn-desktop');
  const mBtn = document.getElementById('btn-mobile');
  if (mode === 'mobile') {
    canvas.classList.add('mobile');
    mBtn.classList.add('active');
    dBtn.classList.remove('active');
  } else {
    canvas.classList.remove('mobile');
    dBtn.classList.add('active');
    mBtn.classList.remove('active');
  }
};

window.toggleLoginModal = (open) => {
  document.getElementById('wf-login-modal').classList.toggle('open', open);
};

document.addEventListener('DOMContentLoaded', renderShell);
