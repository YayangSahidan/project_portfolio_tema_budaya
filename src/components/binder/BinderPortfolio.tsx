"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  PAGE_ORDER,
  PROFILE,
  PROJECTS,
  PROJECTS_BY_ID,
  PageId,
  ProjectItem,
} from "@/data/portfolio";
import { DesktopSpiralRings, MobileSpiralRings } from "./SpiralRings";
import { DesktopBinderTabs, MobileBinderTabs } from "./BinderTabs";
import { CurvedFlipSheet } from "./CurvedFlipSheet";
import { PatrakomalaBorderStrip } from "@/components/ornaments/PatrakomalaSvg";
import { ImageLightbox } from "@/components/ui/ImageLightbox";
import { getHomeSpread } from "@/components/spreads/HomeSpread";
import { getTocSpread } from "@/components/spreads/TocSpread";
import { getAboutSpread } from "@/components/spreads/AboutSpread";
import { getSkillsSpread } from "@/components/spreads/SkillsSpread";
import { getWorkMapSpread } from "@/components/spreads/WorkMapSpread";
import { getProjectDetailSpread } from "@/components/spreads/ProjectDetailSpread";
import { getContactSpread } from "@/components/spreads/ContactSpread";

interface FlipTransition {
  id: number;
  mode: "desktop" | "mobile";
  fromIndex: number;
  toIndex: number;
  direction: "next" | "prev";
  /** Continuous progress 0 (flat start) -> 1 (flat landed) */
  progress: number;
  isDragging: boolean;
  /** True only when a cancelled drag springs smoothly back to fromIndex */
  isReverting: boolean;
}

const DESKTOP_TURN_DURATION = 720;
const MOBILE_TURN_DURATION = 540;

function clampIndex(idx: number): number {
  return Math.max(0, Math.min(PAGE_ORDER.length - 1, idx));
}

function getIndexFromPageId(id: string): number {
  return PAGE_ORDER.findIndex((p) => p.id === id);
}

function getPageByIndex(idx: number) {
  return PAGE_ORDER[clampIndex(idx)] ?? PAGE_ORDER[0];
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

/**
 * Flowing physical paper easing:
 * Immediate gentle lift on frame 1 -> steady smooth glide -> velvety air-cushion landing.
 */
function flowingPaperEase(t: number): number {
  const x = clamp01(t);
  const easeOut = 1 - Math.pow(1 - x, 2.5);
  const smoothS = x * x * (3 - 2 * x);
  return 0.56 * easeOut + 0.44 * smoothS;
}

export function BinderPortfolio() {
  // Single Source of Truth: currentIndex (settled page) + transition (active turn)
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [transition, setTransition] = useState<FlipTransition | null>(null);
  const [reducedFadeKey, setReducedFadeKey] = useState(0);
  const [cornerHover, setCornerHover] = useState<"left" | "right" | null>(null);
  const [hoveredProjectId, setHoveredProjectId] = useState<PageId | null>(null);
  const [lightboxProject, setLightboxProject] = useState<ProjectItem | null>(
    null
  );

  // Synchronous refs eliminate ALL stale closures in rAF / keyboard / hashchange / drag
  const currentIndexRef = useRef<number>(0);
  const transitionRef = useRef<FlipTransition | null>(null);
  const transitionIdRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const lastInternalHashRef = useRef<string | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const mobileStageRef = useRef<HTMLDivElement | null>(null);

  const dragSessionRef = useRef<{
    mode: "desktop" | "mobile";
    direction: "next" | "prev";
    fromIndex: number;
    toIndex: number;
    startX: number;
    startY: number;
    dragSpan: number;
    locked: boolean;
    active: boolean;
  } | null>(null);

  // Warm-preload & decode all 5 portfolio images once on mount
  useEffect(() => {
    const urls = [PROFILE.profileImage, ...PROJECTS.map((p) => p.image)];
    urls.forEach((url) => {
      const img = new window.Image();
      img.src = url;
      if (typeof img.decode === "function") {
        img.decode().catch(() => {});
      }
    });
  }, []);

  const stopRaf = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const setSettledIndex = useCallback((idx: number) => {
    const safe = clampIndex(idx);
    currentIndexRef.current = safe;
    setCurrentIndex(safe);
  }, []);

  const setActiveTransition = useCallback((next: FlipTransition | null) => {
    transitionRef.current = next;
    setTransition(next);
  }, []);

  /**
   * Authoritative current logical index:
   * - If a committed flip is in-flight, returns its destination (`toIndex`).
   * - If idle, dragging, or reverting, returns `currentIndexRef.current`.
   */
  const getLogicalIndex = useCallback((): number => {
    const active = transitionRef.current;
    if (active && !active.isDragging && !active.isReverting) {
      return active.toIndex;
    }
    return currentIndexRef.current;
  }, []);

  const syncBrowserHash = useCallback((targetIndex: number) => {
    if (typeof window === "undefined") return;
    const pageId = getPageByIndex(targetIndex).id;
    const desiredHash = `#${pageId}`;
    lastInternalHashRef.current = pageId;
    if (window.location.hash !== desiredHash) {
      // Preserve Next.js App Router history.state so internal router sync never bounces back
      window.history.pushState(window.history.state, "", desiredHash);
    }
  }, []);

  /**
   * Cancels any in-flight animation cleanly and settles to its logical index.
   * Ensures rapid clicks/drags never get stuck or snap back to stale pages.
   */
  const settlePendingTransition = useCallback((): number => {
    stopRaf();
    transitionIdRef.current += 1;
    dragSessionRef.current = null;

    const settledIdx = getLogicalIndex();
    setSettledIndex(settledIdx);
    setActiveTransition(null);
    return settledIdx;
  }, [getLogicalIndex, setActiveTransition, setSettledIndex, stopRaf]);

  const runTransitionLoop = useCallback(
    (
      mode: "desktop" | "mobile",
      fromIndex: number,
      toIndex: number,
      direction: "next" | "prev",
      startProgress: number,
      targetProgress: number,
      isReverting: boolean
    ) => {
      stopRaf();
      transitionIdRef.current += 1;
      const myId = transitionIdRef.current;

      const baseDuration =
        mode === "desktop" ? DESKTOP_TURN_DURATION : MOBILE_TURN_DURATION;
      const distance = Math.abs(targetProgress - startProgress);
      const duration = Math.max(200, baseDuration * Math.max(0.35, distance));
      const startTime = performance.now();

      // Immediate first frame response (zero dead-delay)
      const initialProgress =
        startProgress === 0 && targetProgress === 1 ? 0.02 : startProgress;

      setActiveTransition({
        id: myId,
        mode,
        fromIndex,
        toIndex,
        direction,
        progress: initialProgress,
        isDragging: false,
        isReverting,
      });

      const step = (now: number) => {
        // Stale loop guard: if a newer transition started, exit immediately
        if (transitionIdRef.current !== myId) return;

        const elapsed = now - startTime;
        const linear = clamp01(elapsed / duration);

        const nextProgress =
          linear >= 1
            ? targetProgress
            : startProgress === 0 && targetProgress === 1
            ? Math.max(0.02, flowingPaperEase(linear))
            : startProgress +
              (targetProgress - startProgress) *
                (1 - Math.pow(1 - linear, 2.5));

        if (linear < 1) {
          setActiveTransition({
            id: myId,
            mode,
            fromIndex,
            toIndex,
            direction,
            progress: nextProgress,
            isDragging: false,
            isReverting,
          });
          rafRef.current = requestAnimationFrame(step);
        } else {
          rafRef.current = null;
          const finalIndex = isReverting ? fromIndex : toIndex;
          setSettledIndex(finalIndex);
          setActiveTransition(null);
          if (!isReverting && mode === "mobile" && typeof window !== "undefined") {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }
      };

      rafRef.current = requestAnimationFrame(step);
    },
    [setActiveTransition, setSettledIndex, stopRaf]
  );

  const navigateToIndex = useCallback(
    (rawTargetIndex: number, updateHash = true) => {
      const targetIndex = clampIndex(rawTargetIndex);

      // Interrupt any running flip cleanly first (never blocks rapid clicks!)
      const originIndex = settlePendingTransition();

      setHoveredProjectId(null);
      setCornerHover(null);

      if (targetIndex === originIndex) {
        if (updateHash) syncBrowserHash(targetIndex);
        return;
      }

      if (updateHash) {
        syncBrowserHash(targetIndex);
      }

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReduced) {
        setSettledIndex(targetIndex);
        setReducedFadeKey((k) => k + 1);
        return;
      }

      const isDesktop =
        typeof window !== "undefined" &&
        window.matchMedia("(min-width: 1024px)").matches;
      const mode: "desktop" | "mobile" = isDesktop ? "desktop" : "mobile";
      const direction: "next" | "prev" =
        targetIndex > originIndex ? "next" : "prev";

      runTransitionLoop(mode, originIndex, targetIndex, direction, 0, 1, false);
    },
    [runTransitionLoop, setSettledIndex, settlePendingTransition, syncBrowserHash]
  );

  const navigateToPage = useCallback(
    (targetPage: PageId) => {
      const idx = getIndexFromPageId(targetPage);
      if (idx !== -1) {
        navigateToIndex(idx, true);
      }
    },
    [navigateToIndex]
  );

  const goPrev = useCallback(() => {
    const idx = getLogicalIndex();
    if (idx > 0) {
      navigateToIndex(idx - 1, true);
    }
  }, [getLogicalIndex, navigateToIndex]);

  const goNext = useCallback(() => {
    const idx = getLogicalIndex();
    if (idx < PAGE_ORDER.length - 1) {
      navigateToIndex(idx + 1, true);
    }
  }, [getLogicalIndex, navigateToIndex]);

  const navigateToIndexRef = useRef(navigateToIndex);
  useEffect(() => {
    navigateToIndexRef.current = navigateToIndex;
  }, [navigateToIndex]);

  // Mount-only hash initialization + guarded hashchange/popstate sync
  useEffect(() => {
    const initialHash = window.location.hash.replace(/^#/, "");
    const initialIdx = getIndexFromPageId(initialHash);
    if (initialIdx !== -1) {
      setSettledIndex(initialIdx);
      lastInternalHashRef.current = PAGE_ORDER[initialIdx].id;
    } else {
      lastInternalHashRef.current = PAGE_ORDER[0].id;
    }

    const syncFromExternalUrl = () => {
      const hash = window.location.hash.replace(/^#/, "") || "beranda";
      // Ignore hash events triggered by our own internal navigation
      if (hash === lastInternalHashRef.current) {
        return;
      }
      const idx = getIndexFromPageId(hash);
      if (idx === -1) return;
      if (idx === getLogicalIndex()) {
        lastInternalHashRef.current = hash;
        return;
      }
      lastInternalHashRef.current = hash;
      navigateToIndexRef.current(idx, false);
    };

    window.addEventListener("hashchange", syncFromExternalUrl);
    window.addEventListener("popstate", syncFromExternalUrl);
    return () => {
      window.removeEventListener("hashchange", syncFromExternalUrl);
      window.removeEventListener("popstate", syncFromExternalUrl);
    };
  }, [getLogicalIndex, setSettledIndex]);

  // Desktop keyboard arrows (Left / Right)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxProject) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        goPrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrev, lightboxProject]);

  useEffect(() => {
    return () => stopRaf();
  }, [stopRaf]);

  // ==========================================================
  // REAL-TIME INTERACTIVE DRAG-TO-TURN (Desktop Pointer)
  // ==========================================================
  const startDesktopCornerDrag = (
    direction: "next" | "prev",
    e: React.PointerEvent
  ) => {
    if (e.button !== 0) return;

    // Settle any previous flip cleanly so corner clicks/drags NEVER stall
    const originIndex = settlePendingTransition();
    const targetIndex = direction === "next" ? originIndex + 1 : originIndex - 1;
    if (targetIndex < 0 || targetIndex >= PAGE_ORDER.length) return;

    const stageWidth = stageRef.current?.offsetWidth || 1160;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic pointer events without capture support
    }
    setCornerHover(null);

    dragSessionRef.current = {
      mode: "desktop",
      direction,
      fromIndex: originIndex,
      toIndex: targetIndex,
      startX: e.clientX,
      startY: e.clientY,
      dragSpan: Math.max(280, stageWidth * 0.62),
      locked: true,
      active: false,
    };
  };

  const moveDesktopCornerDrag = (e: React.PointerEvent) => {
    const drag = dragSessionRef.current;
    if (!drag || drag.mode !== "desktop") return;

    const dx =
      drag.direction === "next"
        ? drag.startX - e.clientX
        : e.clientX - drag.startX;

    if (!drag.active && Math.abs(dx) > 6) {
      drag.active = true;
      transitionIdRef.current += 1;
    }

    if (drag.active) {
      const progress = clamp01(dx / drag.dragSpan);
      setActiveTransition({
        id: transitionIdRef.current,
        mode: "desktop",
        fromIndex: drag.fromIndex,
        toIndex: drag.toIndex,
        direction: drag.direction,
        progress: Math.max(0.02, progress),
        isDragging: true,
        isReverting: false,
      });
    }
  };

  const endDesktopCornerDrag = () => {
    const drag = dragSessionRef.current;
    if (!drag || drag.mode !== "desktop") return;
    dragSessionRef.current = null;

    if (!drag.active) {
      navigateToIndex(drag.toIndex, true);
      return;
    }

    const currentProgress = transitionRef.current?.progress ?? 0;
    const shouldComplete = currentProgress >= 0.22;

    if (shouldComplete) {
      syncBrowserHash(drag.toIndex);
      runTransitionLoop(
        "desktop",
        drag.fromIndex,
        drag.toIndex,
        drag.direction,
        currentProgress,
        1,
        false
      );
    } else {
      // Spring smoothly back to origin without mutating URL hash
      runTransitionLoop(
        "desktop",
        drag.fromIndex,
        drag.toIndex,
        drag.direction,
        currentProgress,
        0,
        true
      );
    }
  };

  // ==========================================================
  // REAL-TIME INTERACTIVE SWIPE-TO-TURN (Mobile / Tablet)
  // ==========================================================
  const handleMobileTouchStart = (e: React.TouchEvent) => {
    const originIndex = transitionRef.current
      ? settlePendingTransition()
      : currentIndexRef.current;
    const touch = e.touches[0];
    const width = mobileStageRef.current?.offsetWidth || 360;

    dragSessionRef.current = {
      mode: "mobile",
      direction: "next",
      fromIndex: originIndex,
      toIndex: originIndex,
      startX: touch.clientX,
      startY: touch.clientY,
      dragSpan: Math.max(200, width * 0.78),
      locked: false,
      active: false,
    };
  };

  const handleMobileTouchMove = (e: React.TouchEvent) => {
    const drag = dragSessionRef.current;
    if (!drag || drag.mode !== "mobile") return;

    const touch = e.touches[0];
    const rawDx = touch.clientX - drag.startX;
    const rawDy = touch.clientY - drag.startY;

    if (!drag.locked) {
      if (Math.abs(rawDy) > 14 && Math.abs(rawDy) > Math.abs(rawDx)) {
        dragSessionRef.current = null;
        return;
      }
      if (Math.abs(rawDx) > 14 && Math.abs(rawDx) > Math.abs(rawDy) * 1.25) {
        const direction: "next" | "prev" = rawDx < 0 ? "next" : "prev";
        const targetIdx =
          direction === "next" ? drag.fromIndex + 1 : drag.fromIndex - 1;
        if (targetIdx < 0 || targetIdx >= PAGE_ORDER.length) {
          dragSessionRef.current = null;
          return;
        }
        drag.direction = direction;
        drag.toIndex = targetIdx;
        drag.locked = true;
        drag.active = true;
        transitionIdRef.current += 1;
      }
    }

    if (drag.active) {
      const delta = drag.direction === "next" ? -rawDx : rawDx;
      const progress = clamp01(delta / drag.dragSpan);
      setActiveTransition({
        id: transitionIdRef.current,
        mode: "mobile",
        fromIndex: drag.fromIndex,
        toIndex: drag.toIndex,
        direction: drag.direction,
        progress: Math.max(0.02, progress),
        isDragging: true,
        isReverting: false,
      });
    }
  };

  const handleMobileTouchEnd = () => {
    const drag = dragSessionRef.current;
    if (!drag || drag.mode !== "mobile") return;
    dragSessionRef.current = null;

    if (!drag.active) return;

    const currentProgress = transitionRef.current?.progress ?? 0;
    const shouldComplete = currentProgress >= 0.22;

    if (shouldComplete) {
      syncBrowserHash(drag.toIndex);
      runTransitionLoop(
        "mobile",
        drag.fromIndex,
        drag.toIndex,
        drag.direction,
        currentProgress,
        1,
        false
      );
    } else {
      runTransitionLoop(
        "mobile",
        drag.fromIndex,
        drag.toIndex,
        drag.direction,
        currentProgress,
        0,
        true
      );
    }
  };

  // Resolve any PageId into its { left, right } sheet pair
  const renderSpread = useCallback(
    (pageId: PageId) => {
      switch (pageId) {
        case "beranda":
          return getHomeSpread({ onNavigate: navigateToPage });
        case "daftar-isi":
          return getTocSpread({ onNavigate: navigateToPage });
        case "tentang":
          return getAboutSpread();
        case "keahlian":
          return getSkillsSpread();
        case "peta-karya":
          return getWorkMapSpread({
            hoveredProjectId,
            onHoverProject: setHoveredProjectId,
            onNavigate: navigateToPage,
          });
        case "kontak":
          return getContactSpread();
        default: {
          const project = PROJECTS_BY_ID[pageId];
          if (project) {
            return getProjectDetailSpread({
              project,
              onNavigate: navigateToPage,
              onOpenLightbox: setLightboxProject,
            });
          }
          return getHomeSpread({ onNavigate: navigateToPage });
        }
      }
    },
    [hoveredProjectId, navigateToPage]
  );

  const renderDesktopSheet = useCallback(
    (pageId: PageId, side: "left" | "right") => {
      const spread = renderSpread(pageId);
      const meta = getPageByIndex(getIndexFromPageId(pageId));

      return (
        <div
          className={`relative flex h-full w-full flex-col justify-between bg-page border border-border-subtle ${
            side === "left"
              ? "rounded-l-[18px] rounded-r-[12px] pl-8 pr-12 xl:pl-11 xl:pr-14 py-7 xl:py-8 page-spine-left"
              : "rounded-r-[18px] rounded-l-[12px] pl-12 pr-8 xl:pl-14 xl:pr-11 py-7 xl:py-8 page-spine-right"
          }`}
        >
          <div className="flex-1 min-h-0">
            {side === "left" ? spread.left : spread.right}
          </div>

          <footer className="mt-4 flex items-center justify-between pt-2 text-[10px] xl:text-[11px] text-ink-muted select-none">
            {side === "left" ? (
              <>
                <span>{PROFILE.copyright}</span>
                <span className="opacity-0" aria-hidden="true">
                  .
                </span>
              </>
            ) : (
              <>
                <span className="opacity-0" aria-hidden="true">
                  .
                </span>
                <span className="tabular-nums">{meta.code ?? ""}</span>
              </>
            )}
          </footer>
        </div>
      );
    },
    [renderSpread]
  );

  const renderMobilePageCard = useCallback(
    (pageId: PageId) => {
      const spread = renderSpread(pageId);
      const idx = Math.max(0, getIndexFromPageId(pageId));
      const meta = getPageByIndex(idx);

      return (
        <div className="relative rounded-2xl border border-border-subtle bg-page pl-7 pr-5 py-5 sm:pl-9 sm:pr-7 sm:py-7 shadow-xl mobile-page-spine">
          <div className="space-y-8">
            <div>{spread.left}</div>

            <div className="relative flex items-center gap-3" aria-hidden="true">
              <div className="h-px flex-1 bg-border-subtle/80" />
              <span className="text-[10px] text-coral/75">•</span>
              <div className="h-px flex-1 bg-border-subtle/80" />
            </div>

            <div>{spread.right}</div>
          </div>

          <footer className="mt-8 flex items-center justify-between border-t border-border-subtle/70 pt-3 text-[11px] text-ink-muted">
            <span>{PROFILE.copyright}</span>
            <span className="tabular-nums text-coral">
              {meta.code ?? `${idx + 1}/${PAGE_ORDER.length}`}
            </span>
          </footer>
        </div>
      );
    },
    [renderSpread]
  );

  // ==========================================================
  // DERIVED SYNCHRONIZED UI STATE (100% SINGLE SOURCE OF TRUTH)
  // ==========================================================
  const uiIndex = useMemo(() => {
    if (!transition) return currentIndex;
    if (transition.isReverting) return transition.fromIndex;
    if (transition.isDragging) {
      return transition.progress >= 0.5
        ? transition.toIndex
        : transition.fromIndex;
    }
    return transition.toIndex;
  }, [currentIndex, transition]);

  const activeMeta = getPageByIndex(uiIndex);
  const hasPrev = uiIndex > 0;
  const hasNext = uiIndex < PAGE_ORDER.length - 1;

  const isDesktopFlip = transition?.mode === "desktop";
  const isMobileFlip = transition?.mode === "mobile";
  const isNextFlip = transition?.direction === "next";
  const isPrevFlip = transition?.direction === "prev";
  const p = transition ? transition.progress : 0;

  // Exactly 1 base sheet per side (NEVER 2 stacked frames!)
  const leftBasePageId =
    transition && isDesktopFlip
      ? getPageByIndex(isNextFlip ? transition.fromIndex : transition.toIndex).id
      : getPageByIndex(currentIndex).id;

  const rightBasePageId =
    transition && isDesktopFlip
      ? getPageByIndex(isNextFlip ? transition.toIndex : transition.fromIndex).id
      : getPageByIndex(currentIndex).id;

  const mobileBasePageId =
    transition && isMobileFlip
      ? getPageByIndex(isNextFlip ? transition.toIndex : transition.fromIndex).id
      : getPageByIndex(currentIndex).id;

  // Memoize the single turning leaf faces once per transition ID (60 FPS smooth)
  const flipId = transition?.id ?? 0;
  const flipFromId = transition ? getPageByIndex(transition.fromIndex).id : null;
  const flipToId = transition ? getPageByIndex(transition.toIndex).id : null;
  const flipDir = transition?.direction ?? "next";
  const flipMode = transition?.mode ?? "desktop";

  const activeDesktopFront = useMemo(() => {
    if (!flipId || !flipFromId || flipMode !== "desktop") return null;
    return renderDesktopSheet(flipFromId, flipDir === "next" ? "right" : "left");
  }, [flipId, flipFromId, flipDir, flipMode, renderDesktopSheet]);

  const activeDesktopBack = useMemo(() => {
    if (!flipId || !flipToId || flipMode !== "desktop") return null;
    return renderDesktopSheet(flipToId, flipDir === "next" ? "left" : "right");
  }, [flipId, flipToId, flipDir, flipMode, renderDesktopSheet]);

  const activeMobileFront = useMemo(() => {
    if (!flipId || !flipFromId || !flipToId || flipMode !== "mobile") return null;
    return renderMobilePageCard(flipDir === "next" ? flipFromId : flipToId);
  }, [flipId, flipFromId, flipToId, flipDir, flipMode, renderMobilePageCard]);

  // Smooth cast shadows sweeping across underlay pages during the turn
  const rightShadowAlpha = isDesktopFlip
    ? isNextFlip
      ? clamp01(1 - p * 1.18) * 0.56
      : clamp01((p - 0.42) * 1.8) * 0.45 * (1 - p) * 2
    : 0;

  const leftShadowAlpha = isDesktopFlip
    ? isPrevFlip
      ? clamp01(1 - p * 1.18) * 0.56
      : clamp01((p - 0.42) * 1.8) * 0.45 * (1 - p) * 2
    : 0;

  return (
    <div className="relative flex min-h-screen flex-col justify-between bg-canvas text-ink overflow-x-hidden">
      {/* Main Binder Stage */}
      <main className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center px-3 pt-4 pb-2 sm:px-6 lg:px-8 lg:py-6">
        {/* Mobile & Tablet Sticky Index Tabs */}
        <MobileBinderTabs
          activeTab={activeMeta.tab}
          onSelectPage={navigateToPage}
        />

        {/* ======================================================
            DESKTOP 2-PAGE SPIRAL BINDER SPREAD (>= 1024px)
            ====================================================== */}
        <div className="hidden lg:flex w-full items-stretch justify-center">
          <div className="relative flex w-full max-w-[1220px] items-stretch">
            {/* Realistic multi-layer stacked paper thickness edges */}
            <div
              className="pointer-events-none absolute -left-2.5 top-3.5 bottom-3.5 w-4 rounded-l-[18px] border border-r-0 border-border-subtle/50 bg-[#171812]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -left-1.5 top-2 bottom-2 w-3 rounded-l-[18px] border border-r-0 border-border-subtle/80 bg-page/80"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute right-[28px] xl:right-[30px] top-3.5 bottom-3.5 w-4 rounded-r-[18px] border border-l-0 border-border-subtle/50 bg-[#171812]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute right-[31px] xl:right-[33px] top-2 bottom-2 w-3 rounded-r-[18px] border border-l-0 border-border-subtle/80 bg-page/80"
              aria-hidden="true"
            />

            {/* 3D Perspective Binder Spread Container */}
            <div
              ref={stageRef}
              key={reducedFadeKey > 0 ? `fade-${reducedFadeKey}` : "binder"}
              className={`binder-stage relative grid flex-1 grid-cols-2 gap-6 xl:gap-7 h-[600px] xl:h-[650px] ${
                reducedFadeKey > 0 ? "reduced-motion-fade" : ""
              }`}
            >
              {/* LEFT BASE SHEET (Always 1 single clean sheet — zero double stacking) */}
              <div className="relative z-10 h-full w-full">
                {renderDesktopSheet(leftBasePageId, "left")}

                {leftShadowAlpha > 0.01 && (
                  <div
                    className="pointer-events-none absolute inset-0 z-10 rounded-l-[18px] rounded-r-[12px]"
                    style={{
                      background:
                        "linear-gradient(to left, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.34) 44%, transparent 88%)",
                      opacity: leftShadowAlpha,
                    }}
                  />
                )}

                {/* Interactive bottom-left corner peel & drag-to-turn zone */}
                {hasPrev && !transition && (
                  <div
                    role="button"
                    tabIndex={-1}
                    aria-label="Tarik atau klik pojok kiri bawah untuk kembali ke halaman sebelumnya"
                    onMouseEnter={() => setCornerHover("left")}
                    onMouseLeave={() => setCornerHover(null)}
                    onPointerDown={(e) => startDesktopCornerDrag("prev", e)}
                    onPointerMove={moveDesktopCornerDrag}
                    onPointerUp={endDesktopCornerDrag}
                    onPointerCancel={endDesktopCornerDrag}
                    className="group absolute bottom-0 left-0 top-16 z-20 w-10 cursor-grab active:cursor-grabbing rounded-bl-[18px] select-none"
                    title="Klik atau geser dari pojok kiri bawah untuk halaman sebelumnya"
                  >
                    <span
                      className={`page-corner-peel-left pointer-events-none absolute bottom-0 left-0 block rounded-tr-lg shadow-[4px_-4px_12px_rgba(0,0,0,0.65)] ${
                        cornerHover === "left"
                          ? "h-14 w-14 opacity-100"
                          : "h-6 w-6 opacity-55"
                      }`}
                    />
                  </div>
                )}
              </div>

              {/* RIGHT BASE SHEET (Always 1 single clean sheet — zero double stacking) */}
              <div className="relative z-10 h-full w-full">
                {renderDesktopSheet(rightBasePageId, "right")}

                {rightShadowAlpha > 0.01 && (
                  <div
                    className="pointer-events-none absolute inset-0 z-10 rounded-r-[18px] rounded-l-[12px]"
                    style={{
                      background:
                        "linear-gradient(to right, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.34) 44%, transparent 88%)",
                      opacity: rightShadowAlpha,
                    }}
                  />
                )}

                {/* Interactive bottom-right corner peel & drag-to-turn zone */}
                {hasNext && !transition && (
                  <div
                    role="button"
                    tabIndex={-1}
                    aria-label="Tarik atau klik pojok kanan bawah untuk membuka halaman berikutnya"
                    onMouseEnter={() => setCornerHover("right")}
                    onMouseLeave={() => setCornerHover(null)}
                    onPointerDown={(e) => startDesktopCornerDrag("next", e)}
                    onPointerMove={moveDesktopCornerDrag}
                    onPointerUp={endDesktopCornerDrag}
                    onPointerCancel={endDesktopCornerDrag}
                    className="group absolute bottom-0 right-0 top-16 z-20 w-10 cursor-grab active:cursor-grabbing rounded-br-[18px] select-none"
                    title="Klik atau geser dari pojok kanan bawah untuk halaman berikutnya"
                  >
                    <span
                      className={`page-corner-peel-right pointer-events-none absolute bottom-0 right-0 block rounded-tl-lg shadow-[-4px_-4px_12px_rgba(0,0,0,0.65)] ${
                        cornerHover === "right"
                          ? "h-14 w-14 opacity-100"
                          : "h-6 w-6 opacity-55"
                      }`}
                    />
                  </div>
                )}
              </div>

              {/* Single Clean Solid 2-Sided Turning Leaf (mounted ONLY during active flip) */}
              {transition &&
                isDesktopFlip &&
                activeDesktopFront &&
                activeDesktopBack && (
                  <CurvedFlipSheet
                    mode="desktop"
                    direction={transition.direction}
                    progress={transition.progress}
                    frontSheet={activeDesktopFront}
                    backSheet={activeDesktopBack}
                  />
                )}

              {/* 9 Coral-Orange Center Spiral Rings (permanently mounted at z-40) */}
              <DesktopSpiralRings />
            </div>

            {/* 4 Vertical Right-Side Index Tabs */}
            <DesktopBinderTabs
              activeTab={activeMeta.tab}
              onSelectPage={navigateToPage}
            />
          </div>
        </div>

        {/* Subtle Desktop Book-Turn Navigation Bar below binder */}
        <div className="hidden lg:flex mx-auto mt-3.5 w-full max-w-[1188px] items-center justify-between pr-8 text-[11px] text-ink-muted">
          <button
            type="button"
            onClick={goPrev}
            disabled={!hasPrev}
            className="inline-flex items-center gap-2 rounded-full border border-border-subtle px-3 py-1 transition-colors hover:border-coral hover:text-coral disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
          >
            <span aria-hidden="true">←</span>
            <span>Halaman sebelumnya</span>
          </button>

          <div className="flex items-center gap-2 select-none">
            <span className="text-coral">{activeMeta.code ?? "karya"}</span>
            <span>·</span>
            <span className="text-ink-body">{activeMeta.label}</span>
            <span className="text-border-strong">|</span>
            <span>
              Hal {uiIndex + 1}/{PAGE_ORDER.length}
            </span>
            <span className="text-border-strong">|</span>
            <span>Klik/geser pojok bawah halaman atau tekan ← →</span>
          </div>

          <button
            type="button"
            onClick={goNext}
            disabled={!hasNext}
            className="inline-flex items-center gap-2 rounded-full border border-border-subtle px-3 py-1 transition-colors hover:border-coral hover:text-coral disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
          >
            <span>Halaman berikutnya</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>

        {/* ======================================================
            MOBILE & TABLET SINGLE-COLUMN BINDER (< 1024px)
            ====================================================== */}
        <div
          className="flex lg:hidden flex-col w-full max-w-2xl mx-auto pl-2.5"
          onTouchStart={handleMobileTouchStart}
          onTouchMove={handleMobileTouchMove}
          onTouchEnd={handleMobileTouchEnd}
          onTouchCancel={handleMobileTouchEnd}
        >
          <div ref={mobileStageRef} className="mobile-binder-stage relative">
            {/* Left-edge vertical coral spiral rings (permanently z-40) */}
            <MobileSpiralRings />

            {/* Single Base Mobile Page */}
            <div className="relative z-10">
              {renderMobilePageCard(mobileBasePageId)}

              {transition && isMobileFlip && (
                <div
                  className="pointer-events-none absolute inset-0 z-10 rounded-2xl"
                  style={{
                    background:
                      "linear-gradient(to right, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.32) 48%, transparent 90%)",
                    opacity: isNextFlip
                      ? clamp01(1 - p * 1.15) * 0.54
                      : clamp01(p * 1.15) * 0.54,
                  }}
                />
              )}
            </div>

            {/* Active 1-Leaf Turning Page on Mobile */}
            {transition && isMobileFlip && activeMobileFront && (
              <CurvedFlipSheet
                mode="mobile"
                direction={transition.direction}
                progress={transition.progress}
                frontSheet={activeMobileFront}
              />
            )}
          </div>

          {/* Mobile Prev / Next Book-Turn Controls */}
          <div className="mt-4 flex items-center justify-between gap-3 text-xs">
            <button
              type="button"
              onClick={goPrev}
              disabled={!hasPrev}
              className="flex items-center gap-1.5 rounded-full border border-border-subtle bg-page px-4 py-2 text-ink-body transition-colors hover:border-coral hover:text-coral disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <span aria-hidden="true">←</span>
              <span>Sebelumnya</span>
            </button>

            <span className="text-[11px] text-ink-muted tabular-nums">
              {uiIndex + 1} / {PAGE_ORDER.length} · geser halaman
            </span>

            <button
              type="button"
              onClick={goNext}
              disabled={!hasNext}
              className="flex items-center gap-1.5 rounded-full border border-border-subtle bg-page px-4 py-2 text-ink-body transition-colors hover:border-coral hover:text-coral disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <span>Berikutnya</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </main>

      {/* Bottom Repeating Batik Patrakomala Border Strip matching all 10 PDF pages */}
      <div className="w-full py-2.5 sm:py-3 px-2 overflow-hidden">
        <PatrakomalaBorderStrip
          count={22}
          className="text-rust-muted/70"
          itemClassName="w-10 h-8 sm:w-12 sm:h-9 shrink-0"
        />
      </div>

      {/* Lightbox Zoom Modal for _lampiran/ project screenshots */}
      {lightboxProject && (
        <ImageLightbox
          isOpen={true}
          src={lightboxProject.image}
          alt={lightboxProject.title}
          caption={lightboxProject.caption}
          width={lightboxProject.imageWidth}
          height={lightboxProject.imageHeight}
          onClose={() => setLightboxProject(null)}
        />
      )}
    </div>
  );
}
