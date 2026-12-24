import { readdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('public/documents/library');
const output = path.resolve('src/data/libraryCatalog.json');
const overridesPath = path.resolve('src/data/libraryMetadata.json');
const categories = new Set(['gramvikas', 'agriculture', 'education', 'culture']);
let overrides = {};
try { overrides = JSON.parse(await readFile(overridesPath, 'utf8')); } catch (error) {
  if (error.code !== 'ENOENT') throw error;
}

async function listPdfs(directory) {
  let entries;
  try { entries = await readdir(directory, { withFileTypes: true }); }
  catch (error) { if (error.code === 'ENOENT') return []; throw error; }
  const files = await Promise.all(entries.map(async (entry) => {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) return listPdfs(full);
    return entry.isFile() && /\.pdf$/i.test(entry.name) ? [full] : [];
  }));
  return files.flat().sort();
}

const catalog = [];
for (const file of await listPdfs(root)) {
  const bytes = await readFile(file);
  const content = bytes.toString('latin1');
  const pages = [...content.matchAll(/\/Type\s*\/Page\b/g)].length;
  const hasPagesTree = /\/Type\s*\/Pages\b/.test(content);
  if (!content.startsWith('%PDF-') || !content.includes('%%EOF') || !hasPagesTree ||
      (!pages && /\/Count\s+0\b/.test(content))) continue;
  const relative = path.relative(root, file).split(path.sep).join('/');
  const meta = overrides[relative] || {};
  const stem = path.basename(file, path.extname(file)).replace(/[-_]+/g, ' ');
  const folder = relative.split('/')[0];
  const category = categories.has(meta.category) ? meta.category :
    categories.has(folder) ? folder : 'gramvikas';
  const bilingual = (value, fallback) => ({
    mr: value?.mr || fallback, en: value?.en || fallback,
  });
  catalog.push({
    id: relative,
    category,
    title: bilingual(meta.title, stem),
    author: bilingual(meta.author, ''),
    summary: bilingual(meta.summary, ''),
    pages: pages || null,
    bytes: (await stat(file)).size,
    pdfUrl: '/documents/library/' + relative.split('/').map(encodeURIComponent).join('/'),
  });
}
await writeFile(output, JSON.stringify(catalog, null, 2) + '\n');
console.log('Library catalog: ' + catalog.length + ' PDF files');

