window.WF_PAGES = {
  home: {
    label: '१. मुख्यपृष्ठ (Homepage)',
    render: () => `
      <section class="wf-section">
        <div class="wf-img-box wf-hero-box">
          <div style="position:absolute;top:10px;left:12px" class="wf-tag">[ स्लाइड १/४: ग्रामपंचायत कार्यालय / एरियल फोटो ]</div>
          <div class="wf-hero-overlay">
            <h2 style="font-size:15px">नेज गावात आपले स्वागत आहे</h2>
            <p style="font-size:11px;color:#475569">पारदर्शक प्रशासन, नागरिक सेवा आणि शाश्वत ग्रामविकासासाठी अधिकृत माहिती पोर्टल.</p>
          </div>
        </div>
        <div class="wf-grid-4" style="margin-top:12px">
          <div class="wf-card"><div class="wf-card-title">लोकसंख्या (२०११)</div><div>[ ४,१४१ ]</div></div>
          <div class="wf-card"><div class="wf-card-title">कुटुंबे</div><div>[ ८४३ ]</div></div>
          <div class="wf-card"><div class="wf-card-title">साक्षरता दर</div><div>[ ८७.२% ]</div></div>
          <div class="wf-card"><div class="wf-card-title">क्षेत्रफळ (हेक्टर)</div><div>[ ९६२ ]</div></div>
        </div>
      </section>

      <section class="wf-section">
        <div class="wf-pill-row">
          <span class="wf-pill">[icon] ग्रामपंचायत – लोकशाहीची खरी ताकद</span>
          <span class="wf-pill">[icon] गावाचा विकास, ग्रामपंचायतीचा उद्देश</span>
          <span class="wf-pill">[icon] स्वच्छता आणि विकास, ग्रामपंचायतीचे ध्येय</span>
          <span class="wf-pill">← Right-to-Left Marquee →</span>
        </div>
      </section>

      <section class="wf-section">
        <div class="wf-section-head"><h2>माननीय पदाधिकारी (एकसमान कार्ड साईज: 148×188 / 168×208)</h2></div>
        <div class="wf-grid-4">
          <div class="wf-card"><div class="wf-avatar">[मुख्यमंत्री]</div><div class="wf-card-title" style="text-align:center">श्री. देवेंद्र फडणवीस</div></div>
          <div class="wf-card"><div class="wf-avatar">[उपमुख्यमंत्री १]</div><div class="wf-card-title" style="text-align:center">श्री. एकनाथ शिंदे</div></div>
          <div class="wf-card"><div class="wf-avatar">[उपमुख्यमंत्री २]</div><div class="wf-card-title" style="text-align:center">श्रीमती सुनेत्रा पवार</div></div>
          <div class="wf-card"><div class="wf-avatar">[जिल्हा/तालुका/आमदार]</div><div class="wf-card-title" style="text-align:center">जिल्हाधिकारी • CEO • सभापती • BDO • आमदार</div></div>
        </div>
      </section>

      <section class="wf-section">
        <div class="wf-section-head"><h2>नागरिक सेवा</h2><button class="wf-btn-wire wf-btn-blue" onclick="goPage('services')">सर्व पहा →</button></div>
        <div class="wf-grid-3">
          <div class="wf-card"><div class="wf-card-title">दाखले व प्रमाणपत्रे</div><div class="wf-line short"></div></div>
          <div class="wf-card"><div class="wf-card-title">घरपट्टी / पाणीपट्टी (QR)</div><div class="wf-line short"></div></div>
          <div class="wf-card"><div class="wf-card-title">अर्ज व PDF केंद्र</div><div class="wf-line short"></div></div>
        </div>
      </section>

      <section class="wf-section">
        <div class="wf-section-head"><h2>चालू विकासकामे</h2><button class="wf-btn-wire" onclick="goPage('works')">सर्व पहा →</button></div>
        <div class="wf-grid-3">
          <div class="wf-card"><div class="wf-img-box" style="height:90px">[ विकासकाम फोटो १ ]</div><div class="wf-card-title">वॉर्ड क्र. २ रस्ता काँक्रीटीकरण</div><div class="wf-btn-wire">तपशील पहा &gt;</div></div>
          <div class="wf-card"><div class="wf-img-box" style="height:90px">[ विकासकाम फोटो २ ]</div><div class="wf-card-title">बंदिस्त गटार व निचरा काम</div><div class="wf-btn-wire">तपशील पहा &gt;</div></div>
          <div class="wf-card"><div class="wf-img-box" style="height:90px">[ विकासकाम फोटो ३ ]</div><div class="wf-card-title">सौर पथदिवे व पाणीपुरवठा</div><div class="wf-btn-wire">तपशील पहा &gt;</div></div>
        </div>
      </section>

      <section class="wf-section">
        <div class="wf-section-head"><h2>शासकीय योजना व कार्यक्रम</h2><button class="wf-btn-wire" onclick="goPage('schemes')">सर्व पहा →</button></div>
        <div class="wf-grid-3">
          <div class="wf-card"><div class="wf-card-title">जलयुक्त शिवार २.० / मनरेगा</div><div class="wf-line"></div></div>
          <div class="wf-card"><div class="wf-card-title">राष्ट्रीय बायोगॅस व गोबरधन</div><div class="wf-line"></div></div>
          <div class="wf-card"><div class="wf-card-title">ग्रामीण रोजगार निर्मिती (CMEGP)</div><div class="wf-line"></div></div>
        </div>
      </section>

      <section class="wf-section">
        <div class="wf-section-head"><h2>फोटो गॅलरी (Left-to-Right Marquee)</h2><button class="wf-btn-wire" onclick="goPage('gallery')">सर्व पहा →</button></div>
        <div class="wf-grid-4">
          <div class="wf-card"><div class="wf-img-box" style="height:80px">[ फोटो १ ]</div><div class="wf-card-title">नेज परिसर</div><div class="wf-btn-wire">फोटो पाहा (३) &gt;</div></div>
          <div class="wf-card"><div class="wf-img-box" style="height:80px">[ फोटो २ ]</div><div class="wf-card-title">शेती व जलसंधारण</div><div class="wf-btn-wire">फोटो पाहा (२) &gt;</div></div>
          <div class="wf-card"><div class="wf-img-box" style="height:80px">[ फोटो ३ ]</div><div class="wf-card-title">शाळा उपक्रम</div><div class="wf-btn-wire">फोटो पाहा (२) &gt;</div></div>
          <div class="wf-card"><div class="wf-img-box" style="height:80px">[ फोटो ४ ]</div><div class="wf-card-title">विकासकामे</div><div class="wf-btn-wire">फोटो पाहा (२) &gt;</div></div>
        </div>
      </section>

      <section class="wf-section">
        <div class="wf-section-head"><h2>गावाची ओळख व नकाशा (Compact 7:5)</h2><button class="wf-btn-wire wf-btn-blue" onclick="goPage('about')">सविस्तर →</button></div>
        <div class="wf-grid-2">
          <div class="wf-card"><div class="wf-card-title">प्रशासकीय ओळख (२-कॉलम ग्रिड)</div><div class="wf-line"></div><div class="wf-line"></div><div class="wf-line short"></div></div>
          <div class="wf-img-box wf-map-grid" style="min-height:130px">[ Dark Google Map + 32px Row–Column Survey Grid (16.795° N, 74.428° E) ]</div>
        </div>
      </section>

      <section class="wf-section">
        <div class="wf-section-head"><h2>ग्रामपंचायत पदाधिकारी</h2><button class="wf-btn-wire wf-btn-blue" onclick="goPage('gp')">सर्व पहा →</button></div>
        <div class="wf-grid-3">
          <div class="wf-card"><div class="wf-card-title">सरपंच</div><div class="wf-line short"></div></div>
          <div class="wf-card"><div class="wf-card-title">उपसरपंच</div><div class="wf-line short"></div></div>
          <div class="wf-card"><div class="wf-card-title">ग्रामविकास अधिकारी</div><div class="wf-line short"></div></div>
        </div>
      </section>

      <section class="wf-section">
        <div class="wf-pink-title">मुख्यमंत्री समृद्ध पंचायत राज अभियान</div>
        <div class="wf-img-box" style="min-height:150px;margin:10px 0">[ YouTube Video Player — Click to Play (No Autoplay) | ग्रामपंचायत विकास कार्य ]</div>
        <div style="text-align:center"><button class="wf-btn-wire wf-btn-blue" onclick="goPage('samruddha')">अभियानाचे ७ मुख्य घटक व प्रगती पाहा →</button></div>
      </section>

      <section class="wf-section">
        <div class="wf-section-head"><h2>सरकारी लिंक्स व आपत्कालीन क्रमांक</h2></div>
        <div class="wf-grid-2">
          <div class="wf-card"><div class="wf-card-title">महत्त्वाच्या सरकारी वेबसाइट्स (Mobile: 2 Cols | Desktop: 4 Cols)</div><div class="wf-line short"></div></div>
          <div class="wf-card"><div class="wf-card-title">आपत्कालीन संपर्क (१०० / १०८ / १०१) + [ Village Panorama PNG ]</div><div class="wf-line short"></div></div>
        </div>
      </section>
    `,
  },

  about: {
    label: '२.१ गावाविषयी — गावाची ओळख',
    render: () => `
      <section class="wf-section">
        <div class="wf-section-head"><h2>गावाची प्रशासकीय ओळख</h2></div>
        <table class="wf-table">
          <tr><th>तपशील</th><th>माहिती</th></tr>
          <tr><td>ग्रामपंचायत</td><td>ग्रामपंचायत मौजे नेज-शिवपुरी (स्थापना: २७ सप्टेंबर १९५३)</td></tr>
          <tr><td>तालुका / जिल्हा</td><td>हातकणंगले / कोल्हापूर (पिनकोड: ४१६११०)</td></tr>
          <tr><td>जनगणना / LGD कोड</td><td>५६७२८८ / १७८६३८ • क्षेत्रफळ: ९६२ हेक्टर</td></tr>
        </table>
      </section>
    `,
  },

  history: {
    label: '२.२ गावाविषयी — इतिहास',
    render: () => `
      <section class="wf-section">
        <div class="wf-section-head"><h2>नेज गावाचा इतिहास व सांस्कृतिक ओळख</h2></div>
        <div class="wf-grid-2">
          <div class="wf-card"><div class="wf-card-title">४ परिच्छेद + टीप</div><div class="wf-line"></div><div class="wf-line"></div><div class="wf-line short"></div></div>
          <div class="wf-img-box" style="min-height:160px">[ नेज गाव ऐतिहासिक / परिसर फोटो ]</div>
        </div>
      </section>
    `,
  },

  census: {
    label: '२.३ गावाविषयी — लोकसंख्या (पाय चार्ट)',
    render: () => `
      <section class="wf-section">
        <div class="wf-section-head"><h2>लोकसंख्या (जनगणना २०११) — वर चार्ट, खाली टेबल</h2></div>
        <div class="wf-grid-2" style="margin-bottom:16px">
          <div class="wf-card"><div class="wf-pie">५१.५% / ४८.५%</div><div class="wf-card-title" style="text-align:center">स्त्री–पुरुष प्रमाण (Pie Chart)</div></div>
          <div class="wf-card"><div class="wf-pie">८७.२%</div><div class="wf-card-title" style="text-align:center">साक्षरता विश्लेषण (Pie Chart)</div></div>
        </div>
        <table class="wf-table">
          <tr><th>घटक</th><th>आकडेवारी</th></tr>
          <tr><td>एकूण / पुरुष / महिला</td><td>४,१४१ / २,१३३ / २,००८</td></tr>
          <tr><td>कुटुंबे / लिंग गुणोत्तर / साक्षरता</td><td>८४३ / ९४२ / ८७.२%</td></tr>
        </table>
      </section>
    `,
  },

  map: {
    label: '२.४ गावाविषयी — नकाशा (Dark + 32px Grid)',
    render: () => `
      <section class="wf-section">
        <div class="wf-section-head"><h2>भौगोलिक स्थान व नकाशा</h2><span class="wf-btn-wire">[ पूर्ण स्क्रीन ]</span></div>
        <div class="wf-img-box wf-map-grid" style="min-height:280px">[ Dark Google Maps Embed + 32px Row–Column Survey Grid — नेज (१६.७९५° उ., ७४.४२८° पू.) ]</div>
      </section>
    `,
  },

  pride: {
    label: '२.५ गावाविषयी — गावचा अभिमान + गौरव दालन',
    render: () => `
      <section class="wf-section">
        <div class="wf-section-head"><h2>गावचा अभिमान (Spotlight + गौरव दालन सन्मान भिंत)</h2></div>
        <div class="wf-card" style="margin-bottom:12px"><div class="wf-card-title">१. सैनिक व माजी सैनिक (Army Spotlight + ७ कार्ड्स)</div><div class="wf-grid-4">${Array.from({length:4},(_,i)=>`<div class="wf-card"><div class="wf-avatar">[फोटो]</div><div>सुभेदार / जवान ${i+1} (नमुना)</div></div>`).join('')}</div></div>
        <div class="wf-card" style="margin-bottom:12px"><div class="wf-card-title">२. गुणवंत विद्यार्थी (४ कार्ड्स)</div><div class="wf-grid-4">${Array.from({length:4},(_,i)=>`<div class="wf-card">[ विद्यार्थी ${i+1} (नमुना) ]</div>`).join('')}</div></div>
        <div class="wf-card" style="margin-bottom:12px"><div class="wf-card-title">३. नारीशक्ती व गौरवशाली व्यक्तिमत्त्वे (Plum Spotlight + ६ कार्ड्स)</div><div class="wf-grid-3">${Array.from({length:3},(_,i)=>`<div class="wf-card">[ व्यक्तिमत्त्व ${i+1} (नमुना) ]</div>`).join('')}</div></div>
        <div class="wf-gaurav-wall">
          <strong style="display:block;text-align:center;margin-bottom:10px">४. गौरव दालन (सन्मान भिंत — ६ सोनेरी फ्रेम्स)</strong>
          <div class="wf-grid-3">${Array.from({length:6},(_,i)=>`<div><div class="wf-gaurav-frame">[ फोटो ${i+1} ]</div><div class="wf-gaurav-plate">सन्मान नेमप्लेट ${i+1}</div></div>`).join('')}</div>
        </div>
      </section>
    `,
  },

  gallery: {
    label: '२.६ गावाविषयी — फोटो गॅलरी',
    render: () => `
      <section class="wf-section">
        <div class="wf-section-head"><h2>फोटो आणि व्हिडिओ गॅलरी</h2></div>
        <div class="wf-pill-row" style="margin-bottom:12px"><span class="wf-tag">२०२६</span><span class="wf-pill">२०२५</span><span class="wf-pill">२०२४</span><span class="wf-pill">२०२३</span><span class="wf-pill">२०२२</span></div>
        <div class="wf-img-box" style="min-height:170px;margin-bottom:14px">[ २०२६ मधील क्षणचित्रे — Prev / Next फोटो स्लायडर ]</div>
        <div class="wf-grid-4">${Array.from({length:4},(_,i)=>`<div class="wf-card"><div class="wf-img-box" style="height:75px">[ अल्बम ${i+1} ]</div><div class="wf-btn-wire">फोटो पाहा &gt;</div></div>`).join('')}</div>
      </section>
    `,
  },

  gp: {
    label: '३.१ ग्रामपंचायत — पदाधिकारी',
    render: () => `
      <section class="wf-section">
        <div class="wf-section-head"><h2>ग्रामपंचायत पदाधिकारी</h2></div>
        <div class="wf-grid-3">
          <div class="wf-card"><div class="wf-card-title">सरपंच</div><div>[ मा. सौ. दिपाली सदाशिव गोंधळी ]</div></div>
          <div class="wf-card"><div class="wf-card-title">उपसरपंच</div><div>[ मा. श्री. मनोज धोंडीराम कांबळे ]</div></div>
          <div class="wf-card"><div class="wf-card-title">ग्रामविकास अधिकारी</div><div>[ मा. श्रीम. एस. एस. शेळके ]</div></div>
        </div>
      </section>
    `,
  },

  tenure: {
    label: '३.२ ग्रामपंचायत — सरपंच व उपसरपंच कार्यकाळ',
    render: () => `
      <section class="wf-section">
        <div class="wf-section-head"><h2>सरपंच व उपसरपंच कार्यकाळ (१९५३ ते पुढे)</h2><span class="wf-tag">[ नाव / वर्ष शोधा ]</span></div>
        <div class="wf-pill-row" style="margin-bottom:14px"><span class="wf-tag">सरपंच कार्यकीर्द (२०)</span><span class="wf-pill">उपसरपंच कार्यकीर्द (२८)</span></div>
        <div class="wf-grid-3">${Array.from({length:6},(_,i)=>`<div class="wf-card"><span class="wf-tag">#${i+1} | कार्यकाळ</span><div class="wf-card-title">सरपंच / उपसरपंच नाव</div></div>`).join('')}</div>
      </section>
    `,
  },

  members: {
    label: '३.३ ग्रामपंचायत — सदस्य व प्रभाग (अखंड नकाशा)',
    render: () => `
      <section class="wf-section">
        <div class="wf-section-head"><h2>सदस्य व प्रभाग (अखंड नेज–शिवपुरी नकाशा)</h2></div>
        <div class="wf-pill-row" style="margin-bottom:12px">${[1,2,3,4,5,6].map(n=>`<span class="wf-pill">📍 प्रभाग ${n}</span>`).join('')}</div>
        <div class="wf-img-box" style="min-height:260px;position:relative">
          <div>[ अखंड नेज–शिवपुरी नकाशा + प्रभाग १–६ पिन + ग्रामपंचायत कार्यालय हायलाइट ]</div>
          <div class="wf-card" style="margin-top:12px;max-width:250px;border:2px solid #0f172a">
            <div class="wf-card-title">[ पिन क्लिक पॉपअप ]</div>
            <div style="font-size:11px">प्रभाग क्र. • सदस्याचे नाव • स्त्री/पुरुष • प्रवर्ग</div>
          </div>
        </div>
      </section>
    `,
  },

  staff: {
    label: '३.४ ग्रामपंचायत — कर्मचारी (२ स्तंभ + फोटो सर्कल)',
    render: () => `
      <section class="wf-section">
        <div class="wf-section-head"><h2>ग्रामपंचायत कर्मचारी</h2></div>
        <div class="wf-grid-2">
          <div class="wf-card"><div class="wf-card-title">ग्रामपंचायत कार्यालयीन कर्मचारी</div>
            <div class="wf-grid-2"><div class="wf-card"><div class="wf-avatar">[फोटो]</div><div style="text-align:center;font-size:11px">क्लार्क १ / २</div></div><div class="wf-card"><div class="wf-avatar">[फोटो]</div><div style="text-align:center;font-size:11px">शिपाई</div></div></div>
          </div>
          <div class="wf-card"><div class="wf-card-title">पाणीपुरवठा कर्मचारी</div>
            <div class="wf-grid-2"><div class="wf-card"><div class="wf-avatar">[फोटो]</div><div style="text-align:center;font-size:11px">न. पा. पु. १</div></div><div class="wf-card"><div class="wf-avatar">[फोटो]</div><div style="text-align:center;font-size:11px">पाणी सोडणारे</div></div></div>
          </div>
        </div>
      </section>
    `,
  },

  gramSabha: {
    label: '३.५ ग्रामपंचायत — ग्रामसभा नोंदवही (Ledger Book)',
    render: () => `
      <section class="wf-section">
        <div class="wf-section-head"><h2>ग्रामसभा माहिती व वृत्तांत</h2></div>
        <div class="wf-pill-row" style="margin-bottom:10px"><span class="wf-tag">२०२६</span><span class="wf-pill">२०२५</span><span class="wf-pill">२०२४ ★</span><span class="wf-pill">२०२३</span><span class="wf-pill">२०२२</span></div>
        <div class="wf-ledger">
          <div class="wf-ledger-pg"><strong>डावे पान: नोंद तपशील</strong><br>दिनांक • प्रकार • अध्यक्ष • उपस्थिती • सचिव<br>[ 📷 छायाचित्रे ]</div>
          <div class="wf-ledger-pg" style="border-right:0"><strong>उजवे पान: मुद्दे व ठराव</strong><br>१. चर्चेचे मुद्दे<br>✔ मंजूर ठराव [ शिक्का ]</div>
        </div>
      </section>
    `,
  },

  finance: {
    label: '३.६ ग्रामपंचायत — आर्थिक पारदर्शकता',
    render: () => `
      <section class="wf-section">
        <div class="wf-section-head"><h2>आर्थिक पारदर्शकता</h2></div>
        <div class="wf-grid-4" style="margin-bottom:14px">
          <div class="wf-card"><div class="wf-card-title">प्राप्त अनुदान</div><div>[ ₹ ४८,५०,००० ]</div></div>
          <div class="wf-card"><div class="wf-card-title">झालेला खर्च</div><div>[ ₹ ३६,२०,००० ]</div></div>
          <div class="wf-card"><div class="wf-card-title">शिल्लक निधी</div><div>[ ₹ १२,३०,००० ]</div></div>
          <div class="wf-card"><div class="wf-card-title">लेखापरीक्षण</div><div>[ पूर्ण ]</div></div>
        </div>
        <table class="wf-table" style="margin-bottom:14px">
          <tr><th>निधी शीर्षक</th><th>प्राप्त</th><th>खर्च</th><th>शिल्लक</th></tr>
          <tr><td>१५ वा वित्त आयोग (बांधील व अबांधील)</td><td>[ ₹ ३०,००,००० ]</td><td>[ ₹ २३,७०,००० ]</td><td>[ ₹ ६,३०,००० ]</td></tr>
          <tr><td>ग्रामपंचायत स्वनिधी (घरपट्टी / पाणीपट्टी)</td><td>[ ₹ ११,५०,००० ]</td><td>[ ₹ ८,००,००० ]</td><td>[ ₹ ३,५०,००० ]</td></tr>
        </table>
        <div class="wf-grid-3"><div class="wf-card"><div class="wf-card-title">वार्षिक अंदाजपत्रक</div><div class="wf-btn-wire">PDF डाउनलोड</div></div><div class="wf-card"><div class="wf-card-title">लेखापरीक्षण अहवाल</div><div class="wf-btn-wire">PDF डाउनलोड</div></div><div class="wf-card"><div class="wf-card-title">विकासकामे खर्च</div><div class="wf-btn-wire">PDF डाउनलोड</div></div></div>
      </section>
    `,
  },

  committees: {
    label: '३.७ ग्रामपंचायत — समित्या (Tree Infographic)',
    render: () => `
      <section class="wf-section">
        <div class="wf-section-head"><h2>ग्रामपंचायत समित्या (११ समित्या — ट्री इन्फोग्राफिक)</h2></div>
        <div class="wf-tree-box">
          <div style="font-size:12px;font-weight:700">[ झाडाच्या ११ फांद्या व हलणारी पाने — क्लिक केल्यास सभापती व सदस्य पॉपअप ]</div>
          <div class="wf-tree-nodes">${Array.from({length:11},(_,i)=>`<span class="wf-tree-dot">${i+1}</span>`).join('')}</div>
          <span class="wf-tag">ग्रामपंचायत मौजे नेज-शिवपुरी (मूळ)</span>
        </div>
      </section>
    `,
  },

  samruddha: {
    label: '३.८ ग्रामपंचायत — समृद्ध पंचायत अभियान (७ घटक)',
    render: () => `
      <section class="wf-section">
        <div class="wf-section-head"><h2>मुख्यमंत्री समृद्ध पंचायत राज अभियान</h2><span class="wf-btn-wire wf-btn-blue">व्हिडिओ पहा</span></div>
        <div class="wf-grid-3" style="margin-bottom:14px">
          ${Array.from({length:7},(_,i)=>`<div class="wf-card wf-sky-card"><span class="wf-tag">घटक ०${i+1}</span><div class="wf-card-title">अभियान घटक ${i+1} (Sky-Blue कार्ड)</div><div class="wf-line short"></div></div>`).join('')}
        </div>
        <div class="wf-grid-2">
          <div class="wf-card"><div class="wf-card-title">लोकसहभाग, श्रमदान व CSR उपक्रम (३ कार्ड्स)</div><div class="wf-line short"></div></div>
          <div class="wf-card"><div class="wf-card-title">महिला बचत गट (उमेद) व सामाजिक न्याय (३ कार्ड्स)</div><div class="wf-line short"></div></div>
        </div>
      </section>
    `,
  },

  services: {
    label: '४.१ नागरिक सेवा (दाखले, QR, अर्ज PDF, RTI)',
    render: () => `
      <section class="wf-section">
        <div class="wf-section-head"><h2>नागरिक सेवा व अर्ज केंद्र</h2></div>
        <div class="wf-grid-4">
          <div class="wf-card"><div class="wf-card-title">दाखले व प्रमाणपत्रे</div><p style="font-size:11px">जन्म, मृत्यू, रहिवासी, विवाह</p></div>
          <div class="wf-card"><div class="wf-card-title">घरपट्टी व पाणीपट्टी (QR)</div><div class="wf-img-box" style="height:70px">[ UPI / QR ]</div></div>
          <div class="wf-card"><div class="wf-card-title">अर्ज व PDF डाउनलोड केंद्र</div><div class="wf-btn-wire">PDF डाउनलोड</div></div>
          <div class="wf-card"><div class="wf-card-title">माहितीचा अधिकार (RTI)</div><button class="wf-btn-wire wf-btn-blue" onclick="goPage('rti')">RTI पहा →</button></div>
        </div>
      </section>
    `,
  },

  rti: {
    label: '४.२ नागरिक सेवा — माहितीचा अधिकार (RTI)',
    render: () => `
      <section class="wf-section">
        <div class="wf-section-head"><h2>माहितीचा अधिकार (RTI Act, 2005)</h2><span class="wf-btn-wire wf-btn-blue">RTI Online पोर्टल</span></div>
        <div class="wf-grid-3" style="margin-bottom:14px">
          <div class="wf-card"><div class="wf-card-title">जनमाहिती अधिकारी (PIO)</div><div class="wf-line short"></div></div>
          <div class="wf-card"><div class="wf-card-title">सहाय्यक जनमाहिती अधिकारी (APIO)</div><div class="wf-line short"></div></div>
          <div class="wf-card"><div class="wf-card-title">प्रथम अपिलीय अधिकारी (BDO)</div><div class="wf-line short"></div></div>
        </div>
        <div class="wf-grid-3">
          <div class="wf-card"><div class="wf-card-title">शुल्क: ₹१० (BPL मोफत)</div></div>
          <div class="wf-card"><div class="wf-card-title">मुदत: ३० दिवस / ४८ तास</div></div>
          <div class="wf-card"><div class="wf-card-title">कलम ४(१)(ब) स्वयंस्फूर्त माहिती दुवे</div></div>
        </div>
      </section>
    `,
  },

  schemes: {
    label: '५. शासकीय योजना (जलयुक्त शिवार २.०, बायोगॅस, रोजगारसह)',
    render: () => `
      <section class="wf-section">
        <div class="wf-section-head"><h2>केंद्र व राज्य शासकीय योजना (१९ योजना)</h2></div>
        <div class="wf-grid-3">
          <div class="wf-card"><div class="wf-card-title">जलयुक्त शिवार अभियान २.०</div><div class="wf-btn-wire">तपशील पहा</div></div>
          <div class="wf-card"><div class="wf-card-title">राष्ट्रीय बायोगॅस व गोबरधन</div><div class="wf-btn-wire">तपशील पहा</div></div>
          <div class="wf-card"><div class="wf-card-title">ग्रामीण रोजगार निर्मिती (CMEGP)</div><div class="wf-btn-wire">तपशील पहा</div></div>
          <div class="wf-card"><div class="wf-card-title">मनरेगा / पीएम आवास</div><div class="wf-btn-wire">तपशील पहा</div></div>
          <div class="wf-card"><div class="wf-card-title">जल जीवन / स्वच्छ भारत</div><div class="wf-btn-wire">तपशील पहा</div></div>
          <div class="wf-card"><div class="wf-card-title">इतर १४ शासकीय योजना</div><div class="wf-btn-wire">तपशील पहा</div></div>
        </div>
      </section>
    `,
  },

  facilities: {
    label: '६. सुविधा (शाळा, आरोग्य, ७ धार्मिक स्थळे, शेतकरी)',
    render: () => `
      <section class="wf-section">
        <div class="wf-section-head"><h2>गावातील सुविधा व ७ धार्मिक स्थळे</h2></div>
        <div class="wf-grid-4" style="margin-bottom:14px">
          <div class="wf-card"><div class="wf-card-title">शाळा व शिक्षण</div><div class="wf-line short"></div></div>
          <div class="wf-card"><div class="wf-card-title">आरोग्य उपकेंद्र</div><div class="wf-line short"></div></div>
          <div class="wf-card"><div class="wf-card-title">शेतकरी हवामान + बाजारभाव</div><div class="wf-line short"></div></div>
          <div class="wf-card"><div class="wf-card-title">हंगामी पिक सल्ला (खरीप/रब्बी) → योजना → कृषी केंद्रे</div><div class="wf-line short"></div></div>
        </div>
        <div class="wf-card">
          <div class="wf-card-title">नेजमधील ७ धार्मिक स्थळे (झिग-झॅग लेआउट)</div>
          <div class="wf-grid-2" style="margin-top:6px">
            <div class="wf-img-box" style="height:75px">[ १. शिवरत्न गणेश मंदिर चित्र ]</div>
            <div class="wf-card"><div class="wf-card-title">१ ते ७ धार्मिक स्थळे व नकाशा लिंक</div><div class="wf-line"></div></div>
          </div>
        </div>
      </section>
    `,
  },

  notices: {
    label: '७. सूचना व परिपत्रके (Quarterly Static)',
    render: () => `
      <section class="wf-section">
        <div class="wf-section-head"><h2>सूचना व परिपत्रके (त्रैमासिक अद्ययावत)</h2></div>
        <div class="wf-pill-row" style="margin-bottom:12px">
          <span class="wf-tag">सर्व</span><span class="wf-pill">ग्रामसभा व इतिवृत्त</span><span class="wf-pill">शासकीय निर्णय (GR)</span><span class="wf-pill">परिपत्रके</span><span class="wf-pill">महासत्ता घोषणा</span><span class="wf-pill">सार्वजनिक सूचना</span>
        </div>
        <div class="wf-card">${Array.from({length:3},(_,i)=>`<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #cbd5e1;padding:6px 0"><span>[ तिमाही ३ ] सूचना / GR क्र. ${i+1}</span><span class="wf-btn-wire">PDF डाउनलोड | GR लिंक</span></div>`).join('')}</div>
      </section>
    `,
  },

  works: {
    label: '८. विकासकामे',
    render: () => `
      <section class="wf-section">
        <div class="wf-section-head"><h2>विकासकामे</h2><span class="wf-tag">[ फिल्टर: सर्व / चालू / पूर्ण ]</span></div>
        <div class="wf-grid-3">${Array.from({length:3},(_,i)=>`<div class="wf-card"><div class="wf-img-box" style="height:95px">[ विकासकाम फोटो ${i+1} ]</div><div class="wf-card-title">विकासकाम ${i+1}</div><div class="wf-btn-wire">तपशील पहा &gt;</div></div>`).join('')}</div>
      </section>
    `,
  },

  library: {
    label: '९. डिजिटल ग्रंथालय (PDF वाचा व डाउनलोड)',
    render: () => `
      <section class="wf-section">
        <div class="wf-section-head"><h2>डिजिटल ग्रंथालय</h2><span class="wf-tag">[ शोध बॉक्स ]</span></div>
        <div class="wf-pill-row" style="margin-bottom:14px"><span class="wf-tag">सर्व पुस्तके</span><span class="wf-pill">ग्रामविकास</span><span class="wf-pill">शेती</span><span class="wf-pill">स्पर्धा परीक्षा</span><span class="wf-pill">इतिहास</span></div>
        <div class="wf-grid-3">${Array.from({length:6},(_,i)=>`<div class="wf-card"><div class="wf-card-title">PDF पुस्तक ${i+1}</div><div class="wf-line"></div><div style="display:flex;gap:6px"><span class="wf-btn-wire" style="flex:1">वाचा (Read)</span><span class="wf-btn-wire" style="flex:1">डाउनलोड</span></div></div>`).join('')}</div>
      </section>
    `,
  },

  udyam: {
    label: '११. नेज उद्यम (Flipkart-Style B2C + Local SEO)',
    render: () => `
      <section class="wf-section">
        <div class="wf-section-head"><h2>नेज उद्यम — आपल्या गावातील व्यवसाय</h2><span class="wf-tag">LocalBusiness SEO + Video</span></div>
        <div class="wf-grid-2" style="margin-bottom:12px">
          <div class="wf-card"><div class="wf-card-title">हिरो: टू-टोन शीर्षक + सर्च बॉक्स</div><div class="wf-line short"></div></div>
          <div class="wf-img-box" style="min-height:90px">[ ऑटो स्लायडर (मसाले / हस्तकला / पापड / टेलरिंग) ]</div>
        </div>
        <div class="wf-pill-row" style="margin-bottom:12px">
          <span class="wf-tag">सर्व</span><span class="wf-pill">उत्पादने</span><span class="wf-pill">सेवा</span><span class="wf-pill">₹५०० खाली</span><span class="wf-pill">[Lucide Icon कॅटेगरी]</span>
        </div>
        <div class="wf-grid-3">
          <div class="wf-card"><span class="wf-tag">लोकप्रिय</span><div class="wf-card-title">उत्पादन / व्यवसाय कार्ड</div><div class="wf-btn-wire wf-btn-blue">तपशील पहा</div></div>
          <div class="wf-card wf-sky-card" style="grid-column:span 2">
            <div class="wf-card-title">तपशील पॉपअप (Sky-Blue from-white to-sky-50)</div>
            <div style="font-size:11px">गॅलरी (5 फोटो) • [Call] • [WhatsApp हिरवे] • [YouTube/Reel व्हिडिओ] • [Google Maps] • [Share]</div>
          </div>
        </div>
      </section>
    `,
  },

  contact: {
    label: '१०. संपर्क व गावातील सार्वजनिक सेवा डिरेक्टरी',
    render: () => `
      <section class="wf-section">
        <div class="wf-section-head"><h2>संपर्क व कार्यालयीन वेळ</h2></div>
        <div class="wf-grid-2" style="margin-bottom:14px">
          <div class="wf-card"><div class="wf-card-title">कार्यालयाचा पत्ता</div><p style="font-size:12px">ग्रामपंचायत मौजे नेज-शिवपुरी, ता. हातकणंगले, जि. कोल्हापूर ४१६११०</p></div>
          <div class="wf-card"><div class="wf-card-title">कार्यालयीन वेळ व सुट्ट्या</div><div class="wf-line"></div><div class="wf-line short"></div></div>
        </div>
        <div class="wf-section-head"><h2>अत्यावश्यक व सार्वजनिक सेवा संपर्क</h2><span class="wf-tag">केवळ अधिकृत संपर्क (Privacy Protected)</span></div>
        <div class="wf-grid-4">
          <div class="wf-card"><div class="wf-card-title">GP हेल्पलाइन</div><div>9096074799</div></div>
          <div class="wf-card"><div class="wf-card-title">पोलीस पाटील</div><div>[ क्रमांक ]</div></div>
          <div class="wf-card"><div class="wf-card-title">तलाठी / कोतवाल</div><div>[ क्रमांक ]</div></div>
          <div class="wf-card"><div class="wf-card-title">आशा / वायरमन / रेशन / आरोग्य</div><div>[ क्रमांक ]</div></div>
        </div>
      </section>
    `,
  },
};
