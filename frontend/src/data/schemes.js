import { SCHEMES_CENTRAL } from './schemesCentral';
import { SCHEMES_STATE } from './schemesState';
import { SCHEMES_ADDITIONAL } from './schemesAdditional';

const rank = { central: 0, state: 1, district: 2 };
const allSchemes = [...SCHEMES_CENTRAL, ...SCHEMES_STATE.filter((item) => item.id !== 'women-child'), ...SCHEMES_ADDITIONAL];
const uniqueSchemes = new Map(allSchemes.map((item) => [item.id, item]));
export const SCHEMES_DETAIL_DATA = [...uniqueSchemes.values()].sort((a, b) => rank[a.level] - rank[b.level]);
