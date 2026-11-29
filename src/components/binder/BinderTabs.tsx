"use client";

import React from "react";
import { BINDER_TABS, PageId, TabId } from "@/data/portfolio";

interface BinderTabsProps {
  activeTab: TabId;
  onSelectPage: (page: PageId) => void;
}

/**
 * Desktop vertical right-edge index tabs matching the PDF:
 * Beranda | Tentang | Karya | Kontak
 */
export function DesktopBinderTabs({
  activeTab,
  onSelectPage,
}: BinderTabsProps) {
  return (
    <nav
      aria-label="Navigasi tab binder"
      className="hidden lg:flex flex-col gap-2.5 self-start pt-10 -ml-[1px] z-20"
    >
      {BINDER_TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelectPage(tab.targetPage)}
            aria-current={isActive ? "page" : undefined}
            className={`group relative flex items-center justify-center rounded-r-md border border-l-0 py-4 px-2 text-[11px] xl:text-xs font-semibold tracking-wider transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-coral ${
              isActive
                ? "bg-coral border-coral text-canvas translate-x-0.5 shadow-[4px_2px_12px_rgba(242,100,68,0.25)]"
                : "bg-[#24261E] border-border-subtle text-ink-muted hover:bg-[#2E3026] hover:text-ink hover:translate-x-0.5"
            }`}
            style={{ writingMode: "vertical-rl" }}
          >
            {tab.label}
          </button>
        );
      })}
    </nav>
  );
}

/**
 * Mobile / Tablet thumb-friendly sticky tab bar.
 */
export function MobileBinderTabs({ activeTab, onSelectPage }: BinderTabsProps) {
  return (
    <nav
      aria-label="Navigasi portofolio mobile"
      className="sticky top-2 z-40 mb-4 flex lg:hidden items-center justify-between gap-1.5 rounded-xl border border-border-subtle bg-page/95 p-1.5 backdrop-blur-md shadow-lg"
    >
      {BINDER_TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelectPage(tab.targetPage)}
            aria-current={isActive ? "page" : undefined}
            className={`flex-1 rounded-lg py-2 px-2 text-center text-xs font-semibold transition-all duration-200 cursor-pointer ${
              isActive
                ? "bg-coral text-canvas shadow-xs"
                : "text-ink-muted hover:bg-page-elevated hover:text-ink"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </nav>
  );
}
