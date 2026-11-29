import React from "react";
import { TOC_ITEMS, PageId } from "@/data/portfolio";
import { SectionBreadcrumb } from "@/components/ui/SectionBreadcrumb";
import { PatrakomalaSvg } from "@/components/ornaments/PatrakomalaSvg";

interface TocSpreadProps {
  onNavigate: (page: PageId) => void;
}

export function getTocSpread({ onNavigate }: TocSpreadProps) {
  const left = (
    <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden">
      <SectionBreadcrumb label="Daftar Isi" />

      <div className="my-auto space-y-5 z-10">
        <h1 className="font-display text-4xl sm:text-5xl xl:text-[54px] font-normal leading-[1.12] tracking-tight text-ink">
          <span className="block">Daftar</span>
          <span className="block">Isi</span>
        </h1>
        <p className="text-xs sm:text-sm text-ink-muted select-none">
          &lt;/&gt;
        </p>
      </div>

      {/* Bottom-right Batik watermark matching PDF page 2 */}
      <div className="pointer-events-none flex justify-end -mb-3 -mr-2">
        <PatrakomalaSvg
          className="w-44 sm:w-52 text-rust-muted/75"
          strokeWidth={11}
        />
      </div>
    </div>
  );

  const right = (
    <div className="flex h-full flex-col justify-center">
      <p className="mb-4 text-xs sm:text-sm font-medium text-sage">_isi/</p>

      <nav aria-label="Daftar Isi Portofolio" className="w-full">
        <ul className="divide-y divide-border-subtle/85 border-b border-border-subtle/85">
          {TOC_ITEMS.map((item) => (
            <li key={item.targetPage}>
              <button
                type="button"
                onClick={() => onNavigate(item.targetPage)}
                className="group flex w-full items-center justify-between gap-4 py-4 sm:py-5 text-left transition-colors hover:bg-page-elevated/60 px-2 -mx-2 rounded cursor-pointer focus-visible:outline-2 focus-visible:outline-coral"
              >
                <span className="flex items-center gap-4 sm:gap-5">
                  <span className="text-sm sm:text-base font-medium text-coral tabular-nums">
                    {item.code}
                  </span>
                  <span className="text-sm sm:text-base text-ink transition-transform duration-200 group-hover:translate-x-1 group-hover:text-coral">
                    {item.title}
                  </span>
                </span>
                <span
                  className="text-xs text-ink-muted opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:text-coral"
                  aria-hidden="true"
                >
                  buka →
                </span>
              </button>
            </li>
          ))}
        </ul>

        {/* Decorative ruled notebook lines matching PDF page 2 */}
        <div
          className="hidden lg:block divide-y divide-border-subtle/60 border-b border-border-subtle/60"
          aria-hidden="true"
        >
          <div className="h-14" />
          <div className="h-14" />
        </div>
      </nav>
    </div>
  );

  return { left, right };
}
