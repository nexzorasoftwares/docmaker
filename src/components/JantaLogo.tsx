import { JANTA_CONTACT } from "@/lib/constants";

export function JantaLogo({
  compact = false,
  large = false,
}: {
  compact?: boolean;
  large?: boolean;
}) {
  const badgeSizeClass = large
    ? "h-11 w-11 sm:h-12 sm:w-12 rounded-2xl"
    : compact
    ? "h-9 w-9 sm:h-10 sm:w-10 rounded-xl"
    : "h-10 w-10 rounded-xl";

  return (
    <div className="flex items-center gap-2.5 min-w-0 max-w-full">
      {/* DocMaker Golden Document & Seal Emblem */}
      <div
        className={`relative flex shrink-0 items-center justify-center bg-gradient-to-br from-[#eab308] via-[#c98b12] to-[#855704] shadow-sm ring-1 ring-amber-300/80 ${badgeSizeClass}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 36" className="h-[74%] w-[74%]">
          {/* White Folded Document Sheet */}
          <path
            d="M8.5 5.5 H20 L26.5 12 V27.5 A2.2 2.2 0 0 1 24.3 29.7 H8.5 A2.2 2.2 0 0 1 6.3 27.5 V7.7 A2.2 2.2 0 0 1 8.5 5.5 Z"
            fill="#ffffff"
          />
          <path
            d="M20 5.5 V10.8 A1.2 1.2 0 0 0 21.2 12 H26.5 Z"
            fill="#fde68a"
          />

          {/* Document Lines */}
          <path
            d="M10.8 14 H17.5 M10.8 18.5 H20.8 M10.8 23 H16"
            stroke="#b0780b"
            strokeWidth="2.1"
            strokeLinecap="round"
          />

          {/* Verified Seal Stamp */}
          <circle
            cx="24.5"
            cy="24.8"
            r="6.8"
            fill="#6b4506"
            stroke="#ffffff"
            strokeWidth="1.9"
          />
          <path
            d="M21.6 24.8 L23.6 26.8 L27.6 22.8"
            fill="none"
            stroke="#fef08a"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="min-w-0">
        <div
          className={`font-black tracking-tight text-[#3d2804] leading-none whitespace-nowrap ${
            large ? "text-lg sm:text-xl" : "text-sm sm:text-lg"
          }`}
        >
          {JANTA_CONTACT.brandName}
        </div>
        <div
          className={`font-semibold text-[#9a6507] mt-1 leading-snug ${
            large ? "text-xs" : "text-[11px] sm:text-xs truncate"
          }`}
        >
          {JANTA_CONTACT.tagline}
        </div>
      </div>
    </div>
  );
}
