import { CALENDAR_EVENTS_2026, CALENDAR_YEAR, MONTHS_DATA } from '../../data/calendar2026';

export function downloadCalendarPdf(selectedMonthIdx = null) {
  const esc = (s) => s.replace(/[^\x20-\x7E]/g, ' ').replace(/[()\\]/g, '\\$&').trim();
  const events =
    selectedMonthIdx === null
      ? CALENDAR_EVENTS_2026
      : CALENDAR_EVENTS_2026.filter((e) => Number(e.date.split('-')[1]) - 1 === selectedMonthIdx);

  const heading =
    selectedMonthIdx === null
      ? `Gram Panchayat Mauje Nej-Shivpuri - Annual Calendar ${CALENDAR_YEAR}`
      : `GP Nej-Shivpuri - ${MONTHS_DATA[selectedMonthIdx].en} ${CALENDAR_YEAR} Calendar`;

  const lines = [heading, 'Gram Sabha, Public Holidays, Programs & Notices:', ''];
  for (const item of events.slice(0, 26)) {
    lines.push(`${item.date}  [${item.type.toUpperCase()}]  ${item.title.en}`);
  }
  if (events.length > 26) {
    lines.push(`... and ${events.length - 26} more events on the GP Nej portal.`);
  }

  let stream = 'BT /F1 13 Tf 42 752 Td ';
  lines.forEach((line, idx) => {
    const fontCmd = idx === 0 ? '/F1 13 Tf' : idx === 1 ? '/F1 10 Tf' : '/F1 9.5 Tf';
    const step = idx === 0 ? '' : '0 -19 Td ';
    stream += `${step}${fontCmd} (${esc(line)}) Tj `;
  });
  stream += 'ET';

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

  const url = URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }));
  const a = document.createElement('a');
  a.href = url;
  a.download =
    selectedMonthIdx === null
      ? `gp-nej-calendar-${CALENDAR_YEAR}.pdf`
      : `gp-nej-calendar-${CALENDAR_YEAR}-${String(selectedMonthIdx + 1).padStart(2, '0')}.pdf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadEventIcs(event, language = 'mr') {
  const ymd = event.date.replace(/-/g, '');
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//GP Nej-Shivpuri//Calendar//EN',
    'BEGIN:VEVENT',
    `UID:${event.id}@gpnej.gov.in`,
    `DTSTART;VALUE=DATE:${ymd}`,
    `SUMMARY:${event.title[language] || event.title.en}`,
    `DESCRIPTION:${event.desc[language] || event.desc.en}`,
    `LOCATION:${event.location[language] || event.location.en}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `${event.id}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
