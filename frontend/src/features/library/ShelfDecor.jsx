export function ShelfCornerVines({ position = 'right' }) {
  const isLeft = position === 'left';
  return (
    <svg
      viewBox="0 0 110 260"
      aria-hidden="true"
      className={`pointer-events-none absolute -top-6 z-20 h-44 w-20 select-none sm:-top-8 sm:h-56 sm:w-24 ${
        isLeft ? '-left-1 -scale-x-100 sm:left-0' : '-right-1 sm:right-0'
      }`}
    >
      <defs>
        <linearGradient id={`pot-grad-${position}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9A3412" />
          <stop offset="45%" stopColor="#EA580C" />
          <stop offset="100%" stopColor="#7C2D12" />
        </linearGradient>
        <linearGradient id={`rim-grad-${position}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C2410C" />
          <stop offset="50%" stopColor="#FB923C" />
          <stop offset="100%" stopColor="#9A3412" />
        </linearGradient>
      </defs>

      {/* Realistic rounded terracotta pot with soft shading */}
      <ellipse cx="74" cy="49" rx="16" ry="3.5" fill="#451A03" opacity="0.28" />
      <path
        d="M58 24 C59 37, 61 46, 65 49 L83 49 C87 46, 89 37, 90 24 Z"
        fill={`url(#pot-grad-${position})`}
      />
      <rect x="55" y="19" width="38" height="6" rx="3" fill={`url(#rim-grad-${position})`} />
      <ellipse cx="74" cy="19" rx="17" ry="3" fill="#451A03" opacity="0.55" />

      {/* Natural foliage crown */}
      <path d="M58 19 C60 8, 70 5, 74 14 C79 6, 89 8, 90 19 Z" fill="#15803D" />
      <ellipse cx="66" cy="14" rx="8" ry="5" fill="#16A34A" />
      <ellipse cx="81" cy="13" rx="7" ry="5" fill="#22C55E" />
      <ellipse cx="74" cy="11" rx="6" ry="4.5" fill="#4ADE80" opacity="0.65" />

      {/* Long realistic trailing vines draping down past the shelf edge */}
      <path
        d="M84 20 C97 54, 88 102, 95 148 C100 185, 90 220, 96 250"
        fill="none"
        stroke="#15803D"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M66 20 C52 58, 63 108, 56 156 C51 190, 61 218, 55 244"
        fill="none"
        stroke="#166534"
        strokeWidth="1.9"
        strokeLinecap="round"
      />

      {/* Leaves along outer trailing vine */}
      <ellipse cx="92" cy="44" rx="6" ry="3.2" transform="rotate(28 92 44)" fill="#22C55E" />
      <ellipse cx="87" cy="68" rx="5.5" ry="3" transform="rotate(-22 87 68)" fill="#16A34A" />
      <ellipse cx="94" cy="96" rx="6" ry="3.2" transform="rotate(20 94 96)" fill="#22C55E" />
      <ellipse cx="89" cy="124" rx="5.5" ry="3" transform="rotate(-26 89 124)" fill="#15803D" />
      <ellipse cx="97" cy="154" rx="5.8" ry="3.1" transform="rotate(18 97 154)" fill="#22C55E" />
      <ellipse cx="91" cy="184" rx="5.2" ry="2.8" transform="rotate(-20 91 184)" fill="#16A34A" />
      <ellipse cx="96" cy="214" rx="5" ry="2.7" transform="rotate(22 96 214)" fill="#22C55E" />
      <ellipse cx="95" cy="242" rx="4.5" ry="2.4" transform="rotate(-14 95 242)" fill="#15803D" />

      {/* Leaves along inner trailing vine */}
      <ellipse cx="56" cy="48" rx="5.5" ry="3" transform="rotate(-28 56 48)" fill="#16A34A" />
      <ellipse cx="62" cy="78" rx="5.2" ry="2.8" transform="rotate(24 62 78)" fill="#22C55E" />
      <ellipse cx="55" cy="112" rx="5.5" ry="3" transform="rotate(-20 55 112)" fill="#15803D" />
      <ellipse cx="60" cy="146" rx="5" ry="2.7" transform="rotate(20 60 146)" fill="#22C55E" />
      <ellipse cx="54" cy="182" rx="4.8" ry="2.6" transform="rotate(-22 54 182)" fill="#16A34A" />
      <ellipse cx="58" cy="216" rx="4.5" ry="2.4" transform="rotate(16 58 216)" fill="#22C55E" />
    </svg>
  );
}

export function WoodenShelfRow({ children, showCornerPlants = false }) {
  return (
    <div className="relative pt-8">
      {showCornerPlants ? (
        <>
          <ShelfCornerVines position="left" />
          <ShelfCornerVines position="right" />
        </>
      ) : null}
      <div className="relative z-10 flex flex-wrap items-end justify-center gap-3.5 px-4 sm:gap-5 sm:px-10 lg:gap-6 lg:px-12">
        {children}
      </div>
      <div aria-hidden="true" className="relative z-0 -mt-0.5">
        <div className="h-3.5 w-full rounded-t-sm bg-gradient-to-b from-[#B45309] to-[#92400E] shadow-sm" />
        <div className="h-2.5 w-full rounded-b-md border-t border-[#FDE68A]/25 bg-[#78350F] shadow-[0_8px_18px_-4px_rgba(69,26,3,0.45)]" />
      </div>
    </div>
  );
}
