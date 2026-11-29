import React from "react";
import Image from "next/image";
import { PROFILE } from "@/data/portfolio";
import { SectionBreadcrumb } from "@/components/ui/SectionBreadcrumb";
import { FlowerBullet } from "@/components/ornaments/FlowerBullet";

export function getAboutSpread() {
  const left = (
    <div className="flex h-full flex-col justify-between gap-6">
      <SectionBreadcrumb label="Tentang Saya" />

      {/* Split-portrait framed polaroid with 4 corner Patrakomala flowers */}
      <div className="my-auto flex items-center justify-center py-3">
        <div className="relative w-[220px] sm:w-[255px] xl:w-[275px]">
          {/* Subtle tilted paper backing shadow matching PDF page 3 */}
          <div
            className="absolute inset-0 translate-x-2 translate-y-1.5 rotate-[2.2deg] bg-white/12 rounded-[2px]"
            aria-hidden="true"
          />

          {/* White polaroid frame */}
          <div className="relative bg-white p-2 sm:p-2.5 shadow-2xl">
            <div className="relative aspect-[3/4.1] w-full overflow-hidden bg-white">
              <Image
                src={PROFILE.profileImage}
                alt="Foto split-portrait Yayang Sahidan (Sahid)"
                fill
                sizes="(max-width: 768px) 240px, 280px"
                className="object-cover object-top"
                priority
              />
            </div>

            {/* 4 Corner Patrakomala mini flowers */}
            <FlowerBullet className="pointer-events-none absolute -top-2 -left-2 w-4 h-4 text-coral" />
            <FlowerBullet className="pointer-events-none absolute -top-2 -right-2 w-4 h-4 text-coral" />
            <FlowerBullet className="pointer-events-none absolute -bottom-2 -left-2 w-4 h-4 text-coral" />
            <FlowerBullet className="pointer-events-none absolute -bottom-2 -right-2 w-4 h-4 text-coral" />
          </div>
        </div>
      </div>

      <div className="h-1" aria-hidden="true" />
    </div>
  );

  const right = (
    <div className="flex h-full flex-col justify-center gap-5">
      {/* Card 1: _Halo, saya Sahid */}
      <section className="rounded-xl border border-border-subtle bg-page-elevated/85 p-5 sm:p-6">
        <h2 className="inline-block bg-coral px-2.5 py-0.5 text-xs sm:text-[13px] font-semibold text-canvas">
          _Halo, saya {PROFILE.shortName}
        </h2>

        <ul className="mt-5 space-y-2.5 text-xs sm:text-[13px] leading-relaxed text-ink-body">
          {PROFILE.bioPoints.map((point, index) => (
            <li key={index} className="flex items-start gap-2.5">
              <span className="text-coral shrink-0" aria-hidden="true">
                &gt;
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Card 2: _Bahasa & Framework */}
      <section className="rounded-xl border border-border-subtle bg-page-elevated/85 p-5 sm:p-6">
        <h2 className="inline-block bg-coral px-2.5 py-0.5 text-xs sm:text-[13px] font-semibold text-canvas">
          _Bahasa &amp; Framework
        </h2>

        <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 text-xs sm:text-[13px] text-ink-body">
          {PROFILE.languagesAndFrameworks.map((tech) => (
            <li key={tech} className="flex items-center gap-2.5">
              <FlowerBullet className="w-3.5 h-3.5 text-coral shrink-0" />
              <span>{tech}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );

  return { left, right };
}
