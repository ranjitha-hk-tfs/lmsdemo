import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

const prdPath = fileURLToPath(new URL('../LMSPRD.pdf', import.meta.url));
const stopWords = new Set('the a an and or is are was were what which when where how who why does do for of to in on about with from this that please tell me'.split(' '));

export async function searchPrd(query) {
  let document;
  try {
    const data = new Uint8Array(await readFile(prdPath));
    document = await getDocument({ data, useSystemFonts: true }).promise;
    const terms = [...new Set(query.toLowerCase().match(/[a-z0-9]+/g) || [])].filter(term => term.length > 2 && !stopWords.has(term));
    if (!terms.length) return { document: 'LMSPRD.pdf', passages: [] };
    const passages = [];
    for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber++) {
      const page = await document.getPage(pageNumber);
      const content = await page.getTextContent();
      const text = content.items.map(item => item.str || '').join(' ').replace(/\s+/g, ' ').trim();
      const lower = text.toLowerCase();
      const score = terms.reduce((sum, term) => sum + (lower.includes(term) ? 1 : 0), 0);
      if (score) passages.push({ page: pageNumber, text: text.slice(0, 12000), score });
    }
    passages.sort((a, b) => b.score - a.score || a.page - b.page);
    return { document: 'LMSPRD.pdf', passages: passages.slice(0, 4).map(({ page, text }) => ({ page, text })) };
  } catch {
    throw new Error('PRD unavailable or unreadable.');
  } finally { if (document) await document.cleanup(); }
}

