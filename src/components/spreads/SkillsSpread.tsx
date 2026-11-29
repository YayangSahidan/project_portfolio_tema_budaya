import React from "react";
import { SKILLS } from "@/data/portfolio";
import { SectionBreadcrumb } from "@/components/ui/SectionBreadcrumb";
import { SegmentedBar } from "@/components/ui/SegmentedBar";
import { PatrakomalaSvg } from "@/components/ornaments/PatrakomalaSvg";

export function getSkillsSpread() {
  const left = (
    <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden">
      <div className="space-y-6 z-10">
        <SectionBreadcrumb label="Keahlian" />

        <div className="space-y-5">
          <h2 className="inline-block bg-coral px-2.5 py-0.5 text-xs sm:text-[13px] font-semibold text-canvas">
            _Frontend
          </h2>

          <div className="space-y-4">
            {SKILLS.frontend.map((skill, idx) => (
              <SegmentedBar
                key={skill.name}
                label={skill.name}
                percentage={skill.percentage}
                delayMs={80 + idx * 90}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom-right Batik watermark matching PDF page 4 */}
      <div className="pointer-events-none flex justify-end -mb-3 -mr-2">
        <PatrakomalaSvg
          className="w-40 sm:w-48 text-rust-muted/75"
          strokeWidth={11}
        />
      </div>
    </div>
  );

  const right = (
    <div className="flex h-full flex-col justify-center gap-7 sm:gap-8">
      {/* _UI Design */}
      <section className="space-y-5">
        <h2 className="inline-block bg-coral px-2.5 py-0.5 text-xs sm:text-[13px] font-semibold text-canvas">
          _UI Design
        </h2>

        <div className="space-y-4">
          {SKILLS.uiDesign.map((skill, idx) => (
            <SegmentedBar
              key={skill.name}
              label={skill.name}
              percentage={skill.percentage}
              delayMs={180 + idx * 90}
            />
          ))}
        </div>
      </section>

      {/* _Tools Card */}
      <section className="rounded-xl border border-border-subtle bg-page-elevated/85 p-5 sm:p-6">
        <h2 className="inline-block bg-coral px-2.5 py-0.5 text-xs sm:text-[13px] font-semibold text-canvas">
          _Tools
        </h2>

        <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 text-xs sm:text-[13px] text-ink-body">
          {SKILLS.tools.map((tool) => (
            <li key={tool} className="flex items-center gap-2.5">
              <span className="text-coral shrink-0" aria-hidden="true">
                &gt;
              </span>
              <span>{tool}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );

  return { left, right };
}
