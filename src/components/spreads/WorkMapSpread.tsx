import React from "react";
import { PROJECTS, PageId } from "@/data/portfolio";
import { SectionBreadcrumb } from "@/components/ui/SectionBreadcrumb";

interface WorkMapSpreadProps {
  hoveredProjectId: PageId | null;
  onHoverProject: (id: PageId | null) => void;
  onNavigate: (page: PageId) => void;
}

export function getWorkMapSpread({
  hoveredProjectId,
  onHoverProject,
  onNavigate,
}: WorkMapSpreadProps) {
  const left = (
    <div className="flex h-full flex-col justify-between gap-6">
      <SectionBreadcrumb parentLabel="Portofolio" label="Peta Karya" />

      {/* Interactive _karya/ Directory Tree */}
      <div className="my-auto py-2">
        <div className="inline-block bg-coral px-2.5 py-0.5 text-xs sm:text-[13px] font-semibold text-canvas">
          _karya/
        </div>

        <div className="relative ml-3.5 border-l border-border-strong pl-5 pt-4 space-y-3.5">
          {PROJECTS.map((project, index) => {
            const isHighlighted = hoveredProjectId === project.id;
            const isLast = index === PROJECTS.length - 1;
            return (
              <div key={project.id} className="relative flex items-center">
                {/* Horizontal connector branch */}
                <span
                  className={`absolute -left-5 top-1/2 h-px w-5 transition-colors duration-200 ${
                    isHighlighted ? "bg-coral" : "bg-border-strong"
                  }`}
                  aria-hidden="true"
                />
                {/* Mask vertical line below last item */}
                {isLast && (
                  <span
                    className="absolute -left-[21px] top-1/2 bottom-[-16px] w-[3px] bg-page"
                    aria-hidden="true"
                  />
                )}

                <button
                  type="button"
                  onMouseEnter={() => onHoverProject(project.id)}
                  onMouseLeave={() => onHoverProject(null)}
                  onFocus={() => onHoverProject(project.id)}
                  onBlur={() => onHoverProject(null)}
                  onClick={() => onNavigate(project.id)}
                  className={`w-full rounded-md border px-4 py-2.5 text-center text-xs sm:text-[13px] font-medium transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-coral ${
                    isHighlighted
                      ? "border-coral bg-page-hover text-coral shadow-[0_0_0_1px_rgba(242,100,68,0.28)] translate-x-0.5"
                      : "border-border-subtle bg-[#34362C] text-ink hover:border-coral/70"
                  }`}
                >
                  {project.title}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom counter note matching PDF page 5 */}
      <p className="text-[11px] sm:text-xs text-ink-muted">
        <span className="text-coral">&gt; {PROJECTS.length}</span> karya, klik
        untuk membuka detail
      </p>
    </div>
  );

  const right = (
    <div className="flex h-full flex-col justify-center">
      <div className="binder-scroll space-y-2.5 lg:max-h-[470px] xl:max-h-[500px] lg:overflow-y-auto lg:pr-1">
        {PROJECTS.map((project) => {
          const isHighlighted = hoveredProjectId === project.id;
          return (
            <article
              key={project.id}
              onMouseEnter={() => onHoverProject(project.id)}
              onMouseLeave={() => onHoverProject(null)}
              className={`rounded-xl border px-4 py-3 transition-all duration-200 ${
                isHighlighted
                  ? "border-coral bg-page-hover shadow-[0_0_0_1px_rgba(242,100,68,0.28)]"
                  : "border-border-subtle bg-page-elevated/85 hover:border-border-strong"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm sm:text-[15px] font-semibold text-ink">
                  {project.title}
                </h3>
              </div>

              <div className="mt-1.5 space-y-0.5">
                <p className="text-[11px] text-coral">_peran</p>
                <p className="text-xs text-ink-body">
                  <span className="text-ink-muted">&gt;</span> {project.role}
                </p>
              </div>

              <div className="mt-2 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="mb-1 text-[11px] text-coral">_tag</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-sage/75 px-2.5 py-0.5 text-[11px] text-ink-body"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(project.id)}
                  className="shrink-0 bg-coral px-3.5 py-1 text-xs font-semibold text-canvas transition-colors hover:bg-coral-hover cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral"
                >
                  Detail
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );

  return { left, right };
}
