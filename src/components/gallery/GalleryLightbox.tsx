"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  type TouchEvent,
} from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import type { GalleryImage } from "@/lib/gallery";

type GalleryLightboxProps = {
  images: GalleryImage[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

/**
 * Full-screen photograph viewer.
 *
 * Scroll is locked while open, focus moves into the dialog and returns to the
 * photograph that opened it, and arrow keys, on-screen controls and horizontal
 * swipes all move through the collection.
 */
export function GalleryLightbox({
  images,
  index,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const image = images[index];
  const total = images.length;

  const goTo = useCallback(
    (target: number) => onNavigate((target + total) % total),
    [onNavigate, total],
  );

  const previous = useCallback(() => goTo(index - 1), [goTo, index]);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        previous();
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        next();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        "button:not([disabled])",
      );
      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [next, onClose, previous]);

  useEffect(() => {
    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const body = document.body;
    const previousOverflow = body.style.overflow;
    const previousPaddingRight = body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }
    closeRef.current?.focus();

    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPaddingRight;
      previouslyFocused?.focus();
    };
  }, [onClose]);

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;

    if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
      if (deltaX < 0) {
        next();
      } else {
        previous();
      }
    }
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Photograph viewer"
      className="lightbox-backdrop fixed inset-0 z-[100] flex h-[100dvh] w-full flex-col bg-forest-deep/95 backdrop-blur-md"
    >
      <div className="flex shrink-0 items-center justify-between gap-4 px-4 py-4 sm:px-6 sm:py-5">
        <p className="flex items-center gap-3 text-[9px] uppercase tracking-[0.3em] text-ivory/55">
          <span aria-hidden="true" className="h-px w-6 bg-gold/70" />
          RiverMist
          <span aria-hidden="true" className="text-ivory/25">
            /
          </span>
          Gallery
        </p>

        <div className="flex items-center gap-4 sm:gap-6">
          <p className="font-display text-lg tabular-nums text-ivory">
            {String(index + 1).padStart(2, "0")}
            <span className="text-ivory/40"> / {total}</span>
          </p>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close photograph viewer"
            className="inline-flex h-10 w-10 items-center justify-center border border-ivory/20 text-ivory/80 transition-colors duration-300 hover:border-gold hover:text-gold focus-visible:border-gold sm:h-11 sm:w-11"
          >
            <X className="h-5 w-5" strokeWidth={1.25} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-20"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="relative h-full w-full">
          <div key={image.src} className="lightbox-image-enter absolute inset-0">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="100vw"
              quality={90}
              className="object-contain"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={previous}
          aria-label="Previous photograph"
          className="absolute left-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-ivory/15 bg-forest-deep/30 text-ivory/70 transition-colors duration-300 hover:border-gold/70 hover:text-gold focus-visible:border-gold sm:flex"
        >
          <ChevronLeft
            className="h-5 w-5"
            strokeWidth={1.25}
            aria-hidden="true"
          />
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next photograph"
          className="absolute right-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-ivory/15 bg-forest-deep/30 text-ivory/70 transition-colors duration-300 hover:border-gold/70 hover:text-gold focus-visible:border-gold sm:flex"
        >
          <ChevronRight
            className="h-5 w-5"
            strokeWidth={1.25}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="shrink-0 px-4 pb-5 pt-4 text-center sm:px-6 sm:pb-7">
        <p className="mx-auto max-w-2xl font-display text-lg italic text-ivory/90 sm:text-xl">
          {image.title}
        </p>
        <p className="mx-auto mt-2 hidden max-w-3xl text-[11px] leading-relaxed text-ivory/45 sm:block">
          {image.alt}
        </p>

        <div className="mt-4 flex items-center justify-center gap-6 sm:hidden">
          <button
            type="button"
            onClick={previous}
            className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.24em] text-ivory/65 transition-colors hover:text-gold"
          >
            <ChevronLeft
              className="h-4 w-4"
              strokeWidth={1.25}
              aria-hidden="true"
            />
            Previous
          </button>

          <span aria-hidden="true" className="h-4 w-px bg-ivory/15" />

          <button
            type="button"
            onClick={next}
            className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.24em] text-ivory/65 transition-colors hover:text-gold"
          >
            Next
            <ChevronRight
              className="h-4 w-4"
              strokeWidth={1.25}
              aria-hidden="true"
            />
          </button>
        </div>

        <p className="mt-4 hidden text-[8px] uppercase tracking-[0.28em] text-ivory/30 sm:block">
          Use the arrow keys to browse · Esc to close
        </p>
      </div>

      <p className="sr-only" aria-live="polite">
        Photograph {index + 1} of {total}: {image.alt}
      </p>
    </div>
  );
}
