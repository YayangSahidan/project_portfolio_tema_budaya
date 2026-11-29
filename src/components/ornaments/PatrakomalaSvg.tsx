import React from "react";

interface PatrakomalaSvgProps {
  className?: string;
  strokeWidth?: number;
}

/**
 * Lightweight vector Batik Patrakomala motif traced faithfully from the portfolio PDF.
 * Consists of 4 undulating flame-like petals, central receptacle, and 5 sweeping stamens.
 */
export function PatrakomalaSvg({
  className = "w-full h-auto",
  strokeWidth = 10,
}: PatrakomalaSvgProps) {
  return (
    <svg
      viewBox="0 0 720 564"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Top-Left Undulating Petal */}
      <path
        d="M244 298 C192 272 128 242 74 202 C36 174 18 124 22 86 C26 48 64 26 106 24 C144 22 174 56 170 86 C166 106 140 112 118 96 C94 82 78 102 88 142 C102 192 162 246 248 292"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Top-Center Undulating Petal */}
      <path
        d="M254 288 C274 236 306 172 312 108 C316 74 300 58 282 64 C260 72 238 78 232 58 C226 36 254 16 296 18 C326 20 352 6 374 26 C394 44 422 44 414 78 C408 102 396 126 392 152 C386 188 352 222 308 262 C288 278 274 290 264 298"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Bottom-Left Undulating Petal */}
      <path
        d="M240 314 C194 328 146 346 96 366 C66 378 46 404 52 426 C58 446 38 464 56 490 C74 514 96 508 112 534 C126 554 152 552 168 532 C182 514 204 532 222 528 C236 524 222 496 208 462 C192 420 194 374 246 322"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Bottom-Right Undulating Petal */}
      <path
        d="M270 318 C326 314 396 312 454 334 C492 348 504 376 494 402 C484 424 480 450 456 468 C428 488 386 488 364 468 C346 452 338 426 356 416 C374 406 398 416 404 394 C410 374 374 352 334 342 C308 334 286 328 268 322"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* 5 Graceful Sweeping Stamens */}
      <path
        d="M262 300 C338 220 442 146 562 118"
        stroke="currentColor"
        strokeWidth={strokeWidth * 0.92}
        strokeLinecap="round"
      />
      <path
        d="M268 304 C372 226 508 178 646 190"
        stroke="currentColor"
        strokeWidth={strokeWidth * 0.92}
        strokeLinecap="round"
      />
      <path
        d="M272 308 C402 252 558 232 698 326"
        stroke="currentColor"
        strokeWidth={strokeWidth * 0.92}
        strokeLinecap="round"
      />
      <path
        d="M268 314 C394 278 526 286 626 368"
        stroke="currentColor"
        strokeWidth={strokeWidth * 0.9}
        strokeLinecap="round"
      />
      <path
        d="M262 318 C378 326 488 362 544 474"
        stroke="currentColor"
        strokeWidth={strokeWidth * 0.85}
        strokeLinecap="round"
      />

      {/* Stamen Pollen Tips */}
      <circle cx="562" cy="118" r="14" fill="currentColor" />
      <circle cx="646" cy="190" r="14" fill="currentColor" />
      <circle cx="698" cy="326" r="14" fill="currentColor" />
      <circle cx="626" cy="368" r="14" fill="currentColor" />
      <circle cx="544" cy="474" r="12" fill="currentColor" />

      {/* Central Flower Receptacle */}
      <ellipse
        cx="256"
        cy="307"
        rx="24"
        ry="18"
        transform="rotate(-12 256 307)"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Repeating Batik Patrakomala decorative border strip along the bottom edge.
 */
export function PatrakomalaBorderStrip({
  count = 18,
  className = "",
  itemClassName = "w-11 h-9 shrink-0",
}: {
  count?: number;
  className?: string;
  itemClassName?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center gap-3 overflow-hidden select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: count }).map((_, index) => (
        <PatrakomalaSvg
          key={index}
          className={itemClassName}
          strokeWidth={13}
        />
      ))}
    </div>
  );
}
