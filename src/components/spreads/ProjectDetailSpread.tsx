import React from "react";
import Image from "next/image";
import {
  PROJECT_DETAIL_SEQUENCE,
  PageId,
  ProjectItem,
} from "@/data/portfolio";
import { SectionBreadcrumb } from "@/components/ui/SectionBreadcrumb";
import { FlowerBullet } from "@/components/ornaments/FlowerBullet";

interface ProjectDetailSpreadProps {
  project: ProjectItem;
  onNavigate: (page: PageId) => void;
  onOpenLightbox: (project: ProjectItem) => void;
}

export function getProjectDetailSpread({
  project,
  onNavigate,
  onOpenLightbox,
}: ProjectDetailSpreadProps) {
  const detailIdx = PROJECT_DETAIL_SEQUENCE.indexOf(project.id);
  const prevProjectId =
    detailIdx > 0 ? PROJECT_DETAIL_SEQUENCE[detailIdx - 1] : null;
  const nextProjectId =
    detailIdx >= 0 && detailIdx < PROJECT_DETAIL_SEQUENCE.length - 1
      ? PROJECT_DETAIL_SEQUENCE[detailIdx + 1]
      : null;

  const infoSide = (
    <div className="flex h-full flex-col justify-between gap-5">
      <div className="space-y-5">
        <SectionBreadcrumb
          parentLabel="Portofolio"
          label={project.title}
          onParentClick={() => onNavigate("peta-karya")}
        />

        <h1 className="font-display text-2xl sm:text-3xl xl:text-[36px] font-normal leading-[1.18] tracking-tight text-ink">
          {project.displayTitleLines.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </h1>

        <div className="space-y-1.5">
          <p className="text-xs font-medium text-coral">_ringkasan</p>
          <p className="text-xs sm:text-[13px] leading-relaxed text-ink-body">
            {project.summary}
          </p>
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-medium text-coral">_peran</p>
          <p className="text-xs sm:text-[13px] text-ink-body">
            <span className="text-coral">&gt;</span> {project.role}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-sage/80 px-3.5 py-1 text-xs text-ink-body"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Compact project navigation controls: back to Peta Karya + prev/next project */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle/70 pt-3 text-[11px] sm:text-xs">
        <button
          type="button"
          onClick={() => onNavigate("peta-karya")}
          className="inline-flex items-center gap-1.5 text-ink-muted hover:text-coral transition-colors cursor-pointer"
        >
          <span aria-hidden="true">←</span>
          <span>Peta Karya</span>
        </button>

        <div className="flex items-center gap-2">
          {prevProjectId && (
            <button
              type="button"
              onClick={() => onNavigate(prevProjectId)}
              className="rounded border border-border-subtle px-2 py-0.5 text-ink-muted hover:border-coral hover:text-coral transition-colors cursor-pointer"
              title="Karya sebelumnya"
            >
              ← Prev
            </button>
          )}
          <span className="text-ink-muted tabular-nums">
            {detailIdx + 1}/{PROJECT_DETAIL_SEQUENCE.length}
          </span>
          {nextProjectId && (
            <button
              type="button"
              onClick={() => onNavigate(nextProjectId)}
              className="rounded border border-border-subtle px-2 py-0.5 text-ink-muted hover:border-coral hover:text-coral transition-colors cursor-pointer"
              title="Karya berikutnya"
            >
              Next →
            </button>
          )}
        </div>
      </div>
    </div>
  );

  const attachmentSide = (
    <div className="flex h-full flex-col justify-between gap-5">
      <div>
        <p className="text-xs sm:text-sm font-medium text-coral">_lampiran/</p>
        <div className="mt-4 h-px w-full bg-border-subtle/80" />
      </div>

      <div className="my-auto space-y-3.5">
        <div className="relative">
          <button
            type="button"
            onClick={() => onOpenLightbox(project)}
            className="group relative block w-full overflow-hidden rounded-sm border border-border-strong bg-canvas text-left transition-all duration-200 hover:border-coral focus-visible:outline-2 focus-visible:outline-coral cursor-zoom-in"
            aria-label={`Perbesar gambar ${project.title}`}
          >
            <Image
              src={project.image}
              alt={`${project.title} — ${project.caption}`}
              width={project.imageWidth}
              height={project.imageHeight}
              sizes="(max-width: 1024px) 92vw, 44vw"
              className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />

            <span className="pointer-events-none absolute right-2.5 bottom-2.5 rounded-full bg-canvas/85 border border-border-strong px-2.5 py-0.5 text-[10px] text-ink opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              klik untuk zoom ⤢
            </span>
          </button>

          {/* 4 corner coral Patrakomala accents matching PDF pages 6-9 */}
          <FlowerBullet className="pointer-events-none absolute -top-2 -left-2 w-4 h-4 text-coral" />
          <FlowerBullet className="pointer-events-none absolute -top-2 -right-2 w-4 h-4 text-coral" />
          <FlowerBullet className="pointer-events-none absolute -bottom-2 -left-2 w-4 h-4 text-coral" />
          <FlowerBullet className="pointer-events-none absolute -bottom-2 -right-2 w-4 h-4 text-coral" />
        </div>

        <p className="flex items-start gap-2 text-xs leading-relaxed text-ink-muted">
          <FlowerBullet className="w-3.5 h-3.5 text-coral shrink-0 mt-0.5" />
          <span>
            <span className="text-coral">fig.</span> {project.caption}
          </span>
        </p>
      </div>

      <div className="h-1" aria-hidden="true" />
    </div>
  );

  if (project.layout === "info-left") {
    return { left: infoSide, right: attachmentSide };
  }
  return { left: attachmentSide, right: infoSide };
}
