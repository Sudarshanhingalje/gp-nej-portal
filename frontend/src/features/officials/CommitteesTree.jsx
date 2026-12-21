import { COMMITTEES_DATA } from '../../data/committees';
import { formatNumber } from '../../lib/format';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';

const NODE_COORDS = [
  { x: 11, y: 24, color: '#E11D48' },
  { x: 26, y: 17, color: '#6366F1' },
  { x: 42, y: 12, color: '#059669' },
  { x: 58, y: 12, color: '#0D9488' },
  { x: 74, y: 17, color: '#0284C7' },
  { x: 89, y: 24, color: '#D97706' },
  { x: 18, y: 46, color: '#DB2777' },
  { x: 34, y: 46, color: '#65A30D' },
  { x: 50, y: 46, color: '#7C3AED' },
  { x: 66, y: 46, color: '#16A34A' },
  { x: 82, y: 46, color: '#DC2626' },
];

const LEAF_SHADES = ['#4ADE80', '#22C55E', '#16A34A', '#15803D'];

function getBranchPoints(pt, idx) {
  const bx = pt.x * 10;
  const by = pt.y * 6.8;
  const sx = 500;
  const sy = idx < 6 ? 355 : 445;
  const cx = sx + (bx - sx) * 0.42;
  const cy = by + (sy - by) * 0.22;
  return { sx, sy, cx, cy, bx, by };
}

function pointOnBranch(b, t) {
  const mt = 1 - t;
  const x = mt * mt * b.sx + 2 * mt * t * b.cx + t * t * b.bx;
  const y = mt * mt * b.sy + 2 * mt * t * b.cy + t * t * b.by;
  const dx = 2 * mt * (b.cx - b.sx) + 2 * t * (b.bx - b.cx);
  const dy = 2 * mt * (b.cy - b.sy) + 2 * t * (b.by - b.cy);
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  return { x, y, angle };
}

const BRANCH_LEAVES = NODE_COORDS.flatMap((pt, idx) => {
  const b = getBranchPoints(pt, idx);
  const steps = idx < 6 ? [0.22, 0.38, 0.54, 0.7, 0.86] : [0.28, 0.48, 0.68, 0.86];
  return steps.map((t, sIdx) => {
    const { x, y, angle } = pointOnBranch(b, t);
    const side = (idx + sIdx) % 2 === 0 ? -42 : 42;
    return {
      x,
      y,
      rot: angle + 90 + side,
      fill: LEAF_SHADES[(idx + sIdx) % LEAF_SHADES.length],
      delay: `${-((idx * 0.25 + sIdx * 0.35) % 2.4).toFixed(2)}s`,
    };
  });
});

export function CommitteesTree({ onSelect }) {
  const language = useUiStore((s) => s.language);
  const isEn = language === 'en';

  return (
    <>
      {/* Desktop / Tablet Tree Infographic */}
      <div className="relative mx-auto hidden w-full max-w-[1040px] overflow-hidden rounded-2xl border border-[#D3E2D5] bg-gradient-to-b from-[#F4FAF5] to-[#E8F4EA] p-4 shadow-xs md:block">
        <div className="relative aspect-[1000/680] w-full">
          <svg
            viewBox="0 0 1000 680"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full"
          >
            <defs>
              <path id="gp-leaf" d="M0 0 C8 -10 9 -24 0 -36 C-9 -24 -8 -10 0 0 Z" />
            </defs>

            <ellipse cx="500" cy="612" rx="220" ry="16" fill="#86EFAC" opacity="0.45" />
            <path d="M500 605 Q430 612 375 622 M500 605 Q570 612 625 622" stroke="#7A5534" strokeWidth="12" strokeLinecap="round" fill="none" />
            <path d="M500 610 C494 520 496 420 500 320" stroke="#7A5534" strokeWidth="36" strokeLinecap="round" fill="none" />

            {NODE_COORDS.map((pt, idx) => {
              const { sx, sy, cx, cy, bx, by } = getBranchPoints(pt, idx);
              return (
                <path
                  key={idx}
                  d={`M${sx} ${sy} Q${cx} ${cy} ${bx} ${by}`}
                  stroke="#8B623D"
                  strokeWidth={idx < 6 ? 9 : 11}
                  strokeLinecap="round"
                  fill="none"
                />
              );
            })}

            {BRANCH_LEAVES.map((leaf, idx) => (
              <g key={idx} className="gp-leaf-sway" style={{ animationDelay: leaf.delay }}>
                <use
                  href="#gp-leaf"
                  fill={leaf.fill}
                  transform={`translate(${leaf.x.toFixed(1)} ${leaf.y.toFixed(1)}) rotate(${leaf.rot.toFixed(1)}) scale(1.0)`}
                />
              </g>
            ))}

            <rect x="300" y="624" width="400" height="36" rx="18" fill="#012348" />
            <text x="500" y="648" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="700">
              {isEn
                ? 'Gram Panchayat Mauje Nej-Shivpuri (Root)'
                : 'ग्रामपंचायत मौजे नेज-शिवपुरी (मूळ)'}
            </text>
          </svg>

          {COMMITTEES_DATA.map((item, idx) => {
            const coord = NODE_COORDS[idx] || NODE_COORDS[0];
            const title = localize(item.name, language).replace(/^[०-९\d]+\.\s*/, '');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(item)}
                style={{ left: `${coord.x}%`, top: `${coord.y}%` }}
                className="group absolute flex -translate-x-1/2 -translate-y-4 cursor-pointer flex-col items-center focus-visible:outline-none"
              >
                <span
                  style={{ backgroundColor: coord.color }}
                  className="flex h-11 w-11 items-center justify-center rounded-full border-4 border-white text-base font-extrabold text-white shadow-md transition-transform duration-200 group-hover:scale-110 lg:h-12 lg:w-12 lg:text-lg"
                >
                  {formatNumber(idx + 1, language)}
                </span>
                <span aria-hidden="true" className="h-3.5 w-0.5 bg-[#8B623D]" />
                <span
                  style={{ borderTopColor: coord.color, borderTopWidth: '3px' }}
                  className="max-w-[138px] rounded-md border border-[#CBD5E1] bg-white/95 px-2.5 py-1 text-center text-[11px] leading-tight font-bold text-[#0F172A] shadow-sm transition-colors group-hover:border-[#012348] group-hover:bg-[#012348] group-hover:text-white lg:text-xs"
                >
                  {title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Vertical Vine View */}
      <div className="relative space-y-3 pl-7 md:hidden">
        <div className="mb-2 text-sm font-extrabold text-[#012348]">
          {isEn
            ? '🌳 Gram Panchayat Mauje Nej-Shivpuri (11 Committees)'
            : '🌳 ग्रामपंचायत मौजे नेज-शिवपुरी (११ समित्या)'}
        </div>
        <div
          aria-hidden="true"
          className="absolute top-8 bottom-3 left-2.5 w-1.5 rounded-full bg-[#7A5534]"
        />
        {COMMITTEES_DATA.map((item, idx) => {
          const coord = NODE_COORDS[idx] || NODE_COORDS[0];
          const title = localize(item.name, language).replace(/^[०-९\d]+\.\s*/, '');
          const chair = localize(item.chairperson, language);
          const count = formatNumber(item.members.length + 1, language);
          const sub = item.isSample
            ? (isEn ? 'Details to be updated • Sample' : 'माहिती भरायची आहे • नमुना')
            : (isEn ? `Chair: ${chair} • ${count} Members` : `सभापती: ${chair} • ${count} सदस्य`);

          return (
            <div key={item.id} className="relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 -left-[18px] flex -translate-y-1/2 items-center"
              >
                <span className="h-0.5 w-[18px] bg-[#7A5534]" />
                <svg viewBox="0 0 18 12" className="absolute -top-2.5 left-0 h-3 w-4 text-[#4ADE80]">
                  <path d="M1 10 C5 1 13 1 17 5 C12 9 5 11 1 10 Z" fill="currentColor" stroke="#16A34A" strokeWidth="1" />
                </svg>
              </span>
              <button
                type="button"
                onClick={() => onSelect(item)}
                style={{ borderLeftColor: coord.color, borderLeftWidth: '4px' }}
                className="flex w-full cursor-pointer items-center gap-3 rounded-xl border border-[#E2E8F0] bg-white p-3 text-left shadow-xs transition-colors hover:bg-[#F8FAFC]"
              >
                <span
                  style={{ backgroundColor: coord.color }}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-white shadow-xs"
                >
                  {formatNumber(idx + 1, language)}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold text-[#0F172A]">{title}</span>
                  <span className="mt-0.5 block truncate text-xs text-[#64748B]">{sub}</span>
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
}
