import React from "react";
import { PROFILE, PageId } from "@/data/portfolio";
import { PatrakomalaSvg } from "@/components/ornaments/PatrakomalaSvg";

interface HomeSpreadProps {
  onNavigate: (page: PageId) => void;
}

export function getHomeSpread({ onNavigate }: HomeSpreadProps) {
  const left = (
    <div className="flex h-full flex-col justify-between gap-6">
      {/* Top row: location pill & code tag */}
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-ink/80 px-3.5 py-1 text-xs sm:text-[13px] text-ink">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full border border-ink"
            aria-hidden="true"
          />
          {PROFILE.location}
        </span>
        <span className="text-xs sm:text-sm text-ink-muted select-none">
          &lt;/&gt;
        </span>
      </div>

      {/* Center hero Batik Patrakomala vector */}
      <div className="my-auto flex items-center justify-center py-2">
        <PatrakomalaSvg
          className="w-[74%] max-w-[310px] sm:max-w-[340px] text-rust transition-transform duration-500 hover:scale-[1.02]"
          strokeWidth={11}
        />
      </div>

      {/* Bottom Batik caption */}
      <p className="text-[11px] sm:text-xs leading-relaxed text-ink-muted">
        <span className="text-coral">&gt; {PROFILE.batikNoteHighlight}</span>{" "}
        {PROFILE.batikNoteRest}
      </p>
    </div>
  );

  const right = (
    <div className="flex h-full flex-col justify-center gap-5 sm:gap-6">
      <div>
        <p className="text-xs sm:text-sm text-ink-body">_Halo, saya</p>
        <div className="mt-4 h-px w-full bg-border-subtle/80" />
      </div>

      <h1 className="font-display text-4xl sm:text-5xl xl:text-[56px] font-normal leading-[1.12] tracking-tight text-ink">
        <span className="block">Yayang</span>
        <span className="block">Sahidan</span>
      </h1>

      <div className="h-px w-full bg-border-subtle/80" />

      <div className="space-y-3">
        <p className="text-base sm:text-lg xl:text-[21px] font-medium leading-snug text-coral">
          <span>&gt; {PROFILE.roleLine1}</span>
          <span className="block pl-5 sm:pl-6">{PROFILE.roleLine2}</span>
        </p>

        <p className="text-xs sm:text-sm text-sage">
          &gt; {PROFILE.portfolioYear}
        </p>
      </div>

      <div className="pt-1">
        <button
          type="button"
          onClick={() => onNavigate("daftar-isi")}
          className="group inline-flex items-center gap-2 rounded-full border border-ink/85 px-5 py-2 text-xs sm:text-[13px] text-ink transition-all duration-200 hover:border-coral hover:bg-coral hover:text-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral cursor-pointer"
        >
          <span>Lihat Daftar isi</span>
          <span
            className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          >
            →
          </span>
        </button>
      </div>
    </div>
  );

  return { left, right };
}
