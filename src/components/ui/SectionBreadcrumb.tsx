import React from "react";
import { FlowerBullet } from "@/components/ornaments/FlowerBullet";

interface SectionBreadcrumbProps {
  label: string;
  parentLabel?: string;
  onParentClick?: () => void;
  showDivider?: boolean;
}

/**
 * Matches the PDF top-left section breadcrumb style:
 * `> ✿ [Coral Pill Label]` or nested `> ✿ Portofolio` -> `> ✿ [Coral Pill Label]`.
 */
export function SectionBreadcrumb({
  label,
  parentLabel,
  onParentClick,
  showDivider = true,
}: SectionBreadcrumbProps) {
  return (
    <div className="w-full">
      {parentLabel ? (
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-xs sm:text-[13px] font-semibold text-ink">
            <span className="text-ink-muted font-normal">&gt;</span>
            <FlowerBullet className="w-3.5 h-3.5 text-coral shrink-0" />
            {onParentClick ? (
              <button
                type="button"
                onClick={onParentClick}
                className="hover:text-coral transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-coral rounded-xs"
              >
                {parentLabel}
              </button>
            ) : (
              <span>{parentLabel}</span>
            )}
          </div>

          <div className="flex items-center gap-2 pl-3 sm:pl-4">
            <span className="text-ink-muted text-xs sm:text-[13px]">&gt;</span>
            <FlowerBullet className="w-3.5 h-3.5 text-coral shrink-0" />
            <span className="inline-block bg-coral text-canvas font-semibold text-xs sm:text-[13px] px-2.5 py-0.5 leading-snug tracking-tight">
              {label}
            </span>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <span className="text-ink-muted text-xs sm:text-[13px]">&gt;</span>
          <FlowerBullet className="w-3.5 h-3.5 text-coral shrink-0" />
          <span className="inline-block bg-coral text-canvas font-semibold text-xs sm:text-[13px] px-2.5 py-0.5 leading-snug tracking-tight">
            {label}
          </span>
        </div>
      )}

      {showDivider && (
        <div className="mt-4 h-px w-full bg-border-subtle/80" />
      )}
    </div>
  );
}
