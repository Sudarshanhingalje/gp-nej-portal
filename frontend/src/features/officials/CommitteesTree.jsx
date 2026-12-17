import { COMMITTEES_DATA } from '../../data/committees';
import { formatNumber } from '../../lib/format';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';

const NODE_COORDS = [
  { x: 16, y: 34, color: '#E11D48' },
  { x: 32, y: 18, color: '#6366F1' },
  { x: 50, y: 12, color: '#059669' },
  { x: 68, y: 18, color: '#0D9488' },
  { x: 84, y: 34, color: '#0284C7' },
  { x: 22, y: 54, color: '#D97706' },
  { x: 39, y: 40, color: '#EA580C' },
  { x: 61, y: 40, color: '#0891B2' },
  { x: 78, y: 54, color: '#65A30D' },
  { x: 32, y: 69, color: '#7C3AED' },
  { x: 68, y: 69, color: '#DB2777' },
];

const LEAVES = [
  [24, 24, -35, '#4ADE80', '0s'],
  [41, 14, 25, '#22C55E', '-0.8s'],
  [59, 14, -20, '#16A34A', '-1.4s'],
  [76, 24, 38, '#4ADE80', '-0.4s'],
  [12, 44, -45, '#22C55E', '-1.1s'],
  [88, 44, 42, '#16A34A', '-1.9s'],
  [48, 30, -15, '#4ADE80', '-0.6s'],
  [52, 48, 22, '#22C55E', '-1.5s'],
  [27, 62, -32, '#16A34A', '-0.9s'],
  [73, 62, 30, '#4ADE80', '-2.1s'],
  [42, 58, -28, '#22C55E', '-1.2s'],
  [58, 58, 28, '#16A34A', '-0.3s'],
];

export function CommitteesTree({ onSelect }) {
  const language = useUiStore((s) => s.language);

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

            {/* Roots */}
            <path d="M500 605 Q430 612 375 622 M500 605 Q570 612 625 622" stroke="#7A5534" strokeWidth="12" strokeLinecap="round" fill="none" />

            {/* Main Trunk */}
            <path d="M500 610 C492 520 496 445 500 350" stroke="#7A5534" strokeWidth="38" strokeLinecap="round" fill="none" />

            {/* 11 Branches */}
            {NODE_COORDS.map((pt, idx) => {
              const bx = pt.x * 10;
              const by = pt.y * 6.8;
              const sx = 500;
              const sy = by < 300 ? 390 : 455;
              const cx = sx + (bx - sx) * 0.42;
              const cy = by + (sy - by) * 0.18;
              return (
                <path
                  key={idx}
                  d={`M${sx} ${sy} Q${cx} ${cy} ${bx} ${by}`}
                  stroke="#8B623D"
                  strokeWidth={by < 300 ? 10 : 12}
                  strokeLinecap="round"
                  fill="none"
                />
              );
            })}

            {/* Gently Swaying Leaves */}
            {LEAVES.map(([lx, ly, rot, fill, delay], idx) => (
              <g
                key={idx}
                className="gp-leaf-sway"
                style={{ animationDelay: delay }}
              >
                <use
                  href="#gp-leaf"
                  fill={fill}
                  transform={`translate(${lx * 10} ${ly * 6.8}) rotate(${rot}) scale(1.15)`}
                />
              </g>
            ))}

            {/* Root Label */}
            <rect x="300" y="624" width="400" height="36" rx="18" fill="#012348" />
            <text
              x="500"
              y="648"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="15"
              fontWeight="700"
            >
              {language === 'en'
                ? 'Gram Panchayat Mauje Nej-Shivpuri (Root)'
                : 'ग्रामपंचायत मौजे नेज-शिवपुरी (मूळ)'}
            </text>
          </svg>

          {/* 11 Interactive Numbered Nodes */}
          {COMMITTEES_DATA.map((item, idx) => {
            const coord = NODE_COORDS[idx] || NODE_COORDS[0];
            const title = localize(item.name, language).replace(/^[०-९\d]+\.\s*/, '');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(item)}
                style={{ left: `${coord.x}%`, top: `${coord.y}%` }}
                className="group absolute flex -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center gap-1 focus-visible:outline-none"
              >
                <span
                  style={{ backgroundColor: coord.color }}
                  className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-white text-base font-extrabold text-white shadow-md transition-transform duration-200 group-hover:scale-110 lg:h-14 lg:w-14 lg:text-lg"
                >
                  {formatNumber(idx + 1, language)}
                </span>
                <span className="max-w-[138px] rounded-md border border-[#CBD5E1] bg-white/95 px-2 py-0.5 text-center text-[11px] leading-tight font-bold text-[#0F172A] shadow-xs transition-colors group-hover:border-[#012348] group-hover:bg-[#012348] group-hover:text-white lg:text-xs">
                  {title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Vertical Vine View */}
      <div className="relative space-y-3 pl-6 md:hidden">
        <div className="mb-2 text-sm font-extrabold text-[#012348]">
          {language === 'en'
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
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item)}
              className="relative flex w-full cursor-pointer items-center gap-3 rounded-xl border border-[#E2E8F0] bg-white p-3 text-left shadow-xs transition-colors hover:bg-[#F8FAFC]"
            >
              <span
                style={{ backgroundColor: coord.color }}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-white"
              >
                {formatNumber(idx + 1, language)}
              </span>
              <span className="text-sm font-bold text-[#0F172A]">{title}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}
