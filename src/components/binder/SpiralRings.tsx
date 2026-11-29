import React from "react";

/**
 * 9 horizontal coral-orange spiral binder rings spanning the center spine
 * between the left and right notebook pages (desktop 2-page spread).
 * Permanently mounted at z-40 so rings never vanish or flicker during page turns.
 */
export function DesktopSpiralRings() {
  return (
    <div
      className="pointer-events-none absolute inset-y-8 left-1/2 z-40 hidden -translate-x-1/2 lg:flex flex-col items-center justify-between py-2"
      aria-hidden="true"
    >
      {Array.from({ length: 9 }).map((_, idx) => (
        <div
          key={idx}
          className="relative flex items-center justify-center w-[92px] xl:w-[104px] h-5"
        >
          {/* Left punched binder hole */}
          <span className="absolute left-0 h-4 w-4 rounded-full bg-[#10110c] border border-[#3a3c30] shadow-inner" />
          {/* Right punched binder hole */}
          <span className="absolute right-0 h-4 w-4 rounded-full bg-[#10110c] border border-[#3a3c30] shadow-inner" />
          {/* Coral-orange spiral wire bar */}
          <span className="relative z-10 h-[9px] w-[76px] xl:w-[88px] rounded-full bg-coral shadow-[0_3px_7px_rgba(0,0,0,0.58),inset_0_1.5px_1px_rgba(255,255,255,0.3)]" />
        </div>
      ))}
    </div>
  );
}

/**
 * Mobile / Tablet left-edge vertical coral spiral rings so the single-page
 * binder opens horizontally from its physical left spine just like a real notebook.
 */
export function MobileSpiralRings() {
  return (
    <div
      className="pointer-events-none absolute inset-y-7 -left-3 z-40 flex lg:hidden flex-col items-center justify-between py-2"
      aria-hidden="true"
    >
      {Array.from({ length: 9 }).map((_, idx) => (
        <div key={idx} className="relative flex items-center">
          <span className="h-[7px] w-6 rounded-full bg-coral shadow-[0_2px_5px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.3)] z-10" />
          <span className="-ml-2 h-3 w-3 rounded-full bg-[#10110c] border border-[#3a3c30]" />
        </div>
      ))}
    </div>
  );
}
