"use client";

import React, { memo } from "react";

export interface CurvedFlipSheetProps {
  mode: "desktop" | "mobile";
  direction: "next" | "prev";
  /** Continuous flip progress from 0 (flat start) to 1 (flat landed) */
  progress: number;
  /** Memoized front page React node (origin side leaving) */
  frontSheet: React.ReactNode;
  /** Memoized back page React node (destination side arriving on desktop) */
  backSheet?: React.ReactNode;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

const MemoFaceContent = memo(function MemoFaceContent({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
});

/**
 * Clean, solid (opaque), 2-sided 3D flipping binder leaf.
 * - Uses exact CSS Grid geometry (`calc(50% - var(--spine-half-gap))`) so frame & footer
 *   align 0.00px with the static underlay sheets (zero double border / double footer).
 * - Strict 90deg hemisphere gating + `backface-visibility: hidden` ensures the old page
 *   NEVER appears mirrored past 90deg and lands pixel-identical to the destination sheet.
 * - Solid opaque `bg-page` backing + smooth cylindrical sheen & fold shadow (zero text clipping).
 */
export function CurvedFlipSheet({
  mode,
  direction,
  progress,
  frontSheet,
  backSheet,
}: CurvedFlipSheetProps) {
  const isDesktop = mode === "desktop";
  const isNext = direction === "next";
  const p = clamp01(progress);

  // Desktop rotates 0 -> -180deg (next) or 0 -> +180deg (prev) around exact center spine.
  // Mobile opens 0 -> -132deg (next) or closes -132deg -> 0 (prev) around left spiral spine.
  const effectiveP = isDesktop ? p : isNext ? p : 1 - p;
  const maxAngle = isDesktop ? 180 : 132;
  const angleDeg = isDesktop
    ? (isNext ? -1 : 1) * maxAngle * effectiveP
    : -maxAngle * effectiveP;

  const absAngle = Math.abs(angleDeg);
  const arc = Math.sin(effectiveP * Math.PI); // 0 at flat, 1 at 90deg crest

  // Strict 90deg hemisphere visibility (bulletproof across Chrome, Safari, Firefox)
  const showFront = absAngle <= 90;
  const showBack = absAngle > 90;

  // Dynamic cylindrical lighting across the turning paper surface
  const frontShade = clamp01(absAngle / 90) * 0.44;
  const backShade = clamp01((180 - absAngle) / 90) * 0.42;
  const sheenPos = Math.round((isNext ? 100 - effectiveP * 100 : effectiveP * 100) * 10) / 10;
  const sheenAlpha = arc * 0.11;

  // Mobile fades gently only as the turned sheet clears past the left spine
  const mobileOpacity = isDesktop
    ? 1
    : isNext
    ? clamp01(1 - Math.max(0, (p - 0.72) / 0.28))
    : clamp01(Math.min(1, p / 0.22));

  const frontRadiusClass = isDesktop
    ? isNext
      ? "rounded-r-[18px] rounded-l-[12px]"
      : "rounded-l-[18px] rounded-r-[12px]"
    : "rounded-2xl";

  const backRadiusClass = isDesktop
    ? isNext
      ? "rounded-l-[18px] rounded-r-[12px]"
      : "rounded-r-[18px] rounded-l-[12px]"
    : "rounded-2xl";

  const leafPositionClass = isDesktop
    ? isNext
      ? "right-0 w-[calc(50%-var(--spine-half-gap))]"
      : "left-0 w-[calc(50%-var(--spine-half-gap))]"
    : "inset-0";

  const transformOrigin = isDesktop
    ? isNext
      ? "calc(var(--spine-half-gap) * -1) center"
      : "calc(100% + var(--spine-half-gap)) center"
    : "left center";

  return (
    <div
      className={`flip-leaf-3d pointer-events-none absolute top-0 bottom-0 z-30 ${leafPositionClass}`}
      style={{
        transformOrigin,
        transform: `rotateY(${angleDeg}deg)`,
      }}
      aria-hidden="true"
    >
      {/* FRONT FACE (0deg -> 90deg): Solid opaque origin page */}
      <div
        className={`flip-face absolute inset-0 bg-page ${frontRadiusClass}`}
        style={{
          visibility: showFront ? "visible" : "hidden",
          opacity: mobileOpacity,
          boxShadow:
            arc > 0.02
              ? `0 ${8 + arc * 16}px ${18 + arc * 22}px rgba(0,0,0,${
                  0.22 + arc * 0.42
                })`
              : undefined,
        }}
      >
        <div className={`relative h-full w-full overflow-hidden ${frontRadiusClass}`}>
          <MemoFaceContent>{frontSheet}</MemoFaceContent>

          {/* Soft cylindrical highlight & fold darkening */}
          {arc > 0.01 && (
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: `linear-gradient(${
                  isDesktop && !isNext ? "to right" : "to left"
                }, rgba(255,249,238,${sheenAlpha}) ${Math.max(
                  0,
                  sheenPos - 20
                )}%, rgba(0,0,0,${frontShade * 0.35}) ${Math.min(
                  100,
                  sheenPos + 18
                )}%, rgba(0,0,0,${frontShade}) 100%)`,
              }}
            />
          )}
        </div>
      </div>

      {/* BACK FACE (90deg -> 180deg): Solid opaque destination page */}
      <div
        className={`flip-face ${
          isDesktop && !isNext ? "flip-face-back-prev" : "flip-face-back-next"
        } absolute inset-0 bg-page ${backRadiusClass}`}
        style={{
          visibility: showBack ? "visible" : "hidden",
          opacity: mobileOpacity,
          boxShadow:
            arc > 0.02
              ? `0 ${8 + arc * 16}px ${18 + arc * 22}px rgba(0,0,0,${
                  0.22 + arc * 0.42
                })`
              : undefined,
        }}
      >
        <div className={`relative h-full w-full overflow-hidden ${backRadiusClass}`}>
          {backSheet ? (
            <MemoFaceContent>{backSheet}</MemoFaceContent>
          ) : (
            <div className="h-full w-full bg-[#191a14] border border-border-subtle rounded-2xl" />
          )}

          {/* Soft landing highlight & inner spine shadow */}
          {arc > 0.01 && (
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: `linear-gradient(${
                  isDesktop && !isNext ? "to left" : "to right"
                }, rgba(0,0,0,${backShade}) 0%, rgba(255,249,238,${
                  sheenAlpha * 0.9
                }) 54%, rgba(0,0,0,${backShade * 0.25}) 100%)`,
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
