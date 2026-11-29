"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { FlowerBullet } from "@/components/ornaments/FlowerBullet";

interface ImageLightboxProps {
  isOpen: boolean;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  onClose: () => void;
}

/**
 * Lightweight preview lightbox for `_lampiran/` project screenshots.
 * Closes on Escape, backdrop click, or close button.
 */
export function ImageLightbox({
  isOpen,
  src,
  alt,
  caption,
  width,
  height,
  onClose,
}: ImageLightboxProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-xs p-4 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Pratinjau ${alt}`}
    >
      <div
        className="relative w-full max-w-5xl rounded-lg border border-border-strong bg-page p-3 sm:p-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between gap-4 border-b border-border-subtle pb-2.5">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-ink-body min-w-0">
            <FlowerBullet className="w-3.5 h-3.5 text-coral shrink-0" />
            <span className="text-coral shrink-0">fig.</span>
            <span className="truncate">{caption}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-full border border-border-strong px-3 py-1 text-xs text-ink hover:border-coral hover:text-coral transition-colors cursor-pointer"
          >
            Tutup [Esc]
          </button>
        </div>

        <div className="relative flex items-center justify-center overflow-hidden rounded bg-canvas max-h-[75vh]">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            className="max-h-[74vh] w-auto h-auto object-contain"
            priority
          />
        </div>
      </div>
    </div>
  );
}
