import React from "react";

interface NavyaLogoProps {
  className?: string;
  showTagline?: boolean;
}

export function NavyaLogo({
  className = "",
  showTagline = true,
}: NavyaLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width="54"
        height="46"
        viewBox="0 0 120 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Soft sunlit ivory/gold backdrop pill */}
        <rect
          x="2"
          y="4"
          width="116"
          height="88"
          rx="14"
          fill="#FFFDF7"
          stroke="#E8DEC6"
          strokeWidth="2"
        />
        {/* Eco leaf accent left */}
        <path
          d="M18 36C14 26 20 18 30 18C28 28 24 34 18 36Z"
          fill="#2E7D32"
        />
        {/* Twin pitched house roof in bright gold & crisp navy-blue */}
        <path
          d="M24 52L46 30L68 52"
          stroke="#D9A62E"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M42 46L60 28L78 46"
          stroke="#1B4965"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Window grid */}
        <rect x="42" y="42" width="4" height="4" rx="0.8" fill="#1B4965" />
        <rect x="48" y="42" width="4" height="4" rx="0.8" fill="#1B4965" />
        <rect x="42" y="48" width="4" height="4" rx="0.8" fill="#1B4965" />
        <rect x="48" y="48" width="4" height="4" rx="0.8" fill="#1B4965" />
        {/* Modern vertical tower silhouettes */}
        <rect x="78" y="24" width="6" height="28" rx="1" fill="#1B4965" />
        <rect x="86" y="18" width="7" height="34" rx="1" fill="#2A6F97" />
        <rect x="95" y="28" width="6" height="24" rx="1" fill="#1B4965" />
        {/* Signature golden architectural wave */}
        <path
          d="M18 66C40 54 68 68 102 56"
          stroke="#D9A62E"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M26 73C48 64 74 75 100 65"
          stroke="#F0C66B"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Small gold leaf accent right */}
        <path
          d="M96 48C94 42 98 38 104 38C103 44 100 47 96 48Z"
          fill="#D9A62E"
        />
      </svg>

      <div className="leading-tight">
        <span className="block font-display text-xl sm:text-2xl font-bold tracking-tight text-[#1E3A5F]">
          Navya <span className="text-[#C58E17]">Construction</span>
        </span>
        {showTagline && (
          <span className="block text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#64748B]">
            Building a Better Tomorrow
          </span>
        )}
      </div>
    </div>
  );
}
