import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { marketEntries } from '../src/features/udyam/marketData.js';
import { productsFor } from '../src/features/udyam/marketProducts.js';
import { productMetadata } from '../src/features/udyam/productMetadata.js';
import { SITE_CONFIG } from '../src/config/site.config.js';

const escape = value => String(value).replace(/[&<>"']/g, c =>
  ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export function productPages() {
  return {
    name:'nej-udyam-product-pages',
    apply:'build',
    async closeBundle() {
      const dist = resolve('dist');
      const template = await readFile(resolve(dist, 'index.html'), 'utf8');
      for (const entry of marketEntries) for (const product of productsFor(entry)) {
        const m = productMetadata(entry, product, SITE_CONFIG.baseUrl);
        const head = `<title>${escape(m.title)}</title>
          <meta name="description" content="${escape(m.description)}">
          <meta name="keywords" content="${escape(product.name.mr + ', ' + product.name.en + ', Nej Udyam')}">
          <meta name="robots" content="${/^d\d+$/.test(entry.id) ? 'noindex, follow' : 'index, follow'}">
          <link rel="canonical" href="${escape(m.url)}">
          <meta property="og:type" content="website">
          <meta property="og:title" content="${escape(m.title)}">
          <meta property="og:description" content="${escape(m.description)}">
          <meta property="og:url" content="${escape(m.url)}">
          <meta property="og:image" content="${escape(m.image)}">
          <meta property="og:image:alt" content="${escape(m.alt)}">
          <meta name="twitter:card" content="summary_large_image">
          <meta name="twitter:title" content="${escape(m.title)}">
          <meta name="twitter:description" content="${escape(m.description)}">
          <meta name="twitter:image" content="${escape(m.image)}">
          <meta name="twitter:image:alt" content="${escape(m.alt)}">
          <script type="application/ld+json">${JSON.stringify(m.schema).replace(/</g, '\\u003c')}</script>`;
        const html = template
          .replace(/<title>[\s\S]*?<\/title>/gi, '')
          .replace(/<meta\b[^>]*(?:name="(?:description|keywords|robots|twitter:[^"]*)"|property="og:[^"]*")[^>]*>/gi, '')
          .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/gi, '')
          .replace('</head>', head + '</head>')
          .replace('<div id="root"></div>', `<div id="root"><main>
            <nav aria-label="Breadcrumb"><a href="/">मुख्यपृष्ठ</a> / <a href="/nej-udyam">नेज उद्यम</a></nav>
            <h1>${escape(product.name.mr)}</h1><img src="${escape(product.image)}" alt="${escape(m.alt)}">
            <p>${escape(product.description.mr)}</p><p>${escape(product.unit?.mr || '')}</p>
            <p>${product.price != null ? '₹' + escape(product.price) : 'दर माहितीसाठी संपर्क करा'}</p>
            <p>उपलब्धता आणि डिलिव्हरीसाठी विक्रेत्याशी संपर्क साधा.</p>
          </main></div>`);
        const dir = resolve(dist, new URL(m.url).pathname.slice(1));
        await mkdir(dir, { recursive:true });
        await writeFile(resolve(dir, 'index.html'), html);
      }
    }
  };
}
