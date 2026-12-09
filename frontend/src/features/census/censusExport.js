import { CENSUS_2011 } from '../../data/census';
import { localize } from '../../lib/localize';

export function exportCensusCsv(language) {
  const headers = ['Indicator', 'Value'];
  const lines = CENSUS_2011.rows.map((r) => {
    const label = localize(r.label, language).replace(/"/g, '""');
    const val = r.type === 'percent' ? `${r.value}%` : String(r.value);
    return `"${label}","${val}"`;
  });
  const csv = [headers.join(','), ...lines].join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'nej-census-2011.csv';
  link.click();
  URL.revokeObjectURL(url);
}
