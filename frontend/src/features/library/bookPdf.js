export function createBookPdfUrl(book) {
  const title = book.title.en.replace(/[^\x20-\x7E]/g, ' ').trim();
  const author = book.author.en.replace(/[^\x20-\x7E]/g, ' ').trim();
  const summary = book.summary.en.replace(/[^\x20-\x7E]/g, ' ').trim();
  const esc = (s) => s.replace(/[()\\]/g, '\\$&');
  const stream = `BT /F1 16 Tf 50 740 Td (Gram Panchayat Nej - Digital Library) Tj 0 -30 Td /F1 13 Tf (${esc(title)}) Tj 0 -22 Td /F1 10 Tf (Author: ${esc(author)}) Tj 0 -24 Td (${esc(summary.slice(0, 85))}) Tj 0 -16 Td (${esc(summary.slice(85))}) Tj ET`;
  const pdf = `%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj
4 0 obj << /Length ${stream.length} >> stream
${stream}
endstream endobj
5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000241 00000 n 
0000000430 00000 n 
trailer << /Size 6 /Root 1 0 R >>
startxref
500
%%EOF`;
  return URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }));
}
