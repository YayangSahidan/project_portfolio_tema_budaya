"use client";

import React, { useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { SectionBreadcrumb } from "@/components/ui/SectionBreadcrumb";
import { FlowerBullet } from "@/components/ornaments/FlowerBullet";
import {
  PatrakomalaBorderStrip,
  PatrakomalaSvg,
} from "@/components/ornaments/PatrakomalaSvg";

function ContactRightPanel() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contacts.email.display);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for restricted clipboard permissions
      setCopied(false);
    }
  };

  return (
    <div className="flex h-full flex-col justify-between gap-6">
      <div className="space-y-6">
        <SectionBreadcrumb label="Kontak" showDivider={false} />

        <div className="space-y-3.5">
          {/* Email Card (mailto + copy button) */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border-subtle bg-page-elevated/85 px-4 py-3.5 transition-colors hover:border-coral/70">
            <a
              href={PROFILE.contacts.email.href}
              className="group flex min-w-0 flex-1 items-center gap-3 text-xs sm:text-[13px] focus-visible:outline-2 focus-visible:outline-coral rounded-xs"
            >
              <FlowerBullet className="w-3.5 h-3.5 text-coral shrink-0" />
              <span className="text-ink-muted shrink-0">
                {PROFILE.contacts.email.label}
              </span>
              <span className="truncate text-ink group-hover:text-coral transition-colors">
                {PROFILE.contacts.email.display}
              </span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] transition-colors cursor-pointer ${
                copied
                  ? "border-sage bg-sage/15 text-sage"
                  : "border-border-strong text-ink-muted hover:border-coral hover:text-coral"
              }`}
              aria-label="Salin alamat email"
            >
              {copied ? "Tersalin ✓" : "Salin"}
            </button>
          </div>

          {/* GitHub Card */}
          <a
            href={PROFILE.contacts.github.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-page-elevated/85 px-4 py-3.5 text-xs sm:text-[13px] transition-colors hover:border-coral/70 focus-visible:outline-2 focus-visible:outline-coral"
          >
            <span className="flex min-w-0 items-center gap-3">
              <FlowerBullet className="w-3.5 h-3.5 text-coral shrink-0" />
              <span className="text-ink-muted shrink-0">
                {PROFILE.contacts.github.label}
              </span>
              <span className="truncate text-ink group-hover:text-coral transition-colors">
                {PROFILE.contacts.github.display}
              </span>
            </span>
            <span
              className="text-xs text-ink-muted group-hover:text-coral transition-colors shrink-0"
              aria-hidden="true"
            >
              ↗
            </span>
          </a>

          {/* LinkedIn Card */}
          <a
            href={PROFILE.contacts.linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-page-elevated/85 px-4 py-3.5 text-xs sm:text-[13px] transition-colors hover:border-coral/70 focus-visible:outline-2 focus-visible:outline-coral"
          >
            <span className="flex min-w-0 items-center gap-3">
              <FlowerBullet className="w-3.5 h-3.5 text-coral shrink-0" />
              <span className="text-ink-muted shrink-0">
                {PROFILE.contacts.linkedin.label}
              </span>
              <span className="truncate text-ink group-hover:text-coral transition-colors">
                {PROFILE.contacts.linkedin.display}
              </span>
            </span>
            <span
              className="text-xs text-ink-muted group-hover:text-coral transition-colors shrink-0"
              aria-hidden="true"
            >
              ↗
            </span>
          </a>
        </div>
      </div>

      {/* Horizontal row of 7 mini Batik Patrakomala motifs matching PDF page 10 */}
      <div className="pt-2">
        <PatrakomalaBorderStrip
          count={7}
          className="justify-between text-rust-muted/75"
          itemClassName="w-9 h-7 sm:w-10 sm:h-8 shrink-0"
        />
      </div>
    </div>
  );
}

export function getContactSpread() {
  const left = (
    <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden">
      {/* Top row matching PDF page 10 */}
      <div className="flex items-start justify-between gap-4">
        <span className="text-xs sm:text-sm text-ink-muted select-none">
          &lt;/&gt;
        </span>
        <div className="text-right text-[11px] sm:text-xs leading-snug text-sage">
          <p>Portofolio</p>
          <p>{PROFILE.fullName}</p>
        </div>
      </div>

      {/* Hero heading */}
      <div className="my-auto space-y-5 z-10">
        <h1 className="font-display text-4xl sm:text-5xl xl:text-[52px] font-normal leading-[1.12] tracking-tight text-ink">
          <span className="block">Mari</span>
          <span className="block">terhubung</span>
        </h1>
        <p className="text-xs sm:text-[13px] leading-relaxed text-ink-body">
          <span className="text-coral">&gt;</span> {PROFILE.contactStatus}
        </p>
      </div>

      {/* Bottom-right Batik watermark matching PDF page 10 */}
      <div className="pointer-events-none flex justify-end -mb-3 -mr-2">
        <PatrakomalaSvg
          className="w-40 sm:w-48 text-rust-muted/75"
          strokeWidth={11}
        />
      </div>
    </div>
  );

  const right = <ContactRightPanel />;

  return { left, right };
}
