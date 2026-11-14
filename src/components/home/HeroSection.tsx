"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { HeroFilmSlide } from "@/components/home/HeroFilmSlide";
import { HeroPhotographSlide } from "@/components/home/HeroPhotographSlide";
import type { FilmPhase } from "@/types";

/** Horizontal travel time for the slide change, in milliseconds. */
const TRANSITION_MS = 1000;

/** Minimum horizontal travel, in pixels, before a touch gesture turns a slide. */
const SWIPE_THRESHOLD_PX = 56;

type Slide = "film" | "photograph";

/**
 * Two independent full-screen hero slides sharing one viewport:
 *
 *  1. the client film, muted, looping and playing on its own;
 *  2. the client photograph with the brand line, parked to its right.
 *
 * Both slides are rendered on first paint and the visitor may move between them
 * at any time — by the arrows, a horizontal swipe, or the left/right arrow keys
 * while the hero is in view. Nothing waits for the film to finish, and the
 * film's element is never remounted, so playback continues when the photograph
 * is on screen.
 *
 * The hero is a client component only because it owns the media element, the
 * slide state and the horizontal gesture. Everything below it stays
 * server-rendered.
 */
export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const gestureStart = useRef<{ x: number; y: number } | null>(null);

  const [slide, setSlide] = useState<Slide>("film");
  const [motion, setMotion] = useState<"pending" | "allow" | "reduce">(
    "pending",
  );
  const [phase, setPhase] = useState<FilmPhase>("loading");

  // Resolve the motion preference before anything is allowed to autoplay, so
  // reduced-motion visitors never get an unexpected moving picture.
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setMotion(query.matches ? "reduce" : "allow");

    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (motion === "pending") return;

    const video = videoRef.current;
    if (!video) return;

    if (motion === "reduce") {
      // External system only — the `pause` event reports the new state back.
      video.pause();
      return;
    }

    let cancelled = false;

    const start = () => {
      if (cancelled) return;

      video.muted = true;
      void video.play().catch(() => {
        if (cancelled) return;
        // Autoplay was refused; the film waits for the visitor's gesture.
        setPhase("paused");
      });
    };

    if (video.readyState >= 2) start();
    else video.addEventListener("loadeddata", start, { once: true });

    return () => {
      cancelled = true;
      video.removeEventListener("loadeddata", start);
    };
  }, [motion]);

  const showFilm = useCallback(() => setSlide("film"), []);
  const showPhotograph = useCallback(() => setSlide("photograph"), []);

  /*
   * Arrow keys move between the slides while the hero is on screen. The guard
   * on scroll position keeps them from hijacking the rest of the page, and the
   * track never scrolls horizontally, so nothing else depends on these keys.
   */
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        window.scrollY > window.innerHeight * 0.6
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      if (
        target &&
        ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
      ) {
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        showPhotograph();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        showFilm();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showFilm, showPhotograph]);

  /*
   * Touch/pen swipes. `touch-pan-y` on the track keeps vertical page scrolling
   * native while horizontal gestures arrive here, and a swipe only turns the
   * slide when it is clearly horizontal.
   */
  const handlePointerDown = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (event.pointerType === "mouse") return;
      gestureStart.current = { x: event.clientX, y: event.clientY };
    },
    [],
  );

  const handlePointerUp = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      const start = gestureStart.current;
      gestureStart.current = null;
      if (!start) return;

      const deltaX = event.clientX - start.x;
      const deltaY = event.clientY - start.y;

      if (Math.abs(deltaX) < SWIPE_THRESHOLD_PX) return;
      if (Math.abs(deltaX) <= Math.abs(deltaY)) return;

      if (deltaX < 0) showPhotograph();
      else showFilm();
    },
    [showFilm, showPhotograph],
  );

  const handlePointerCancel = useCallback(() => {
    gestureStart.current = null;
  }, []);

  const handlePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    void video.play().catch(() => setPhase("paused"));
  }, []);

  const handlePlaying = useCallback(() => setPhase("playing"), []);

  const handlePause = useCallback(() => setPhase("paused"), []);

  const handleWaiting = useCallback(() => {
    setPhase((current) => (current === "playing" ? "loading" : current));
  }, []);

  const handleError = useCallback(() => setPhase("error"), []);

  const handleTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration === 0) {
      return;
    }

    const ratio = Math.min(1, video.currentTime / video.duration);
    if (progressRef.current) {
      progressRef.current.style.transform = `scaleX(${ratio})`;
    }
  }, []);

  /*
   * Reduced-motion visitors are never autoplayed, so the film stays on its
   * poster until they choose to start it. Deriving the visible phase keeps the
   * effect free of state writes.
   */
  const filmPhase: FilmPhase =
    motion === "reduce" && phase === "loading" ? "paused" : phase;

  return (
    <section
      id="top"
      aria-label="RiverMist Resort"
      className="hero-viewport relative isolate w-full overflow-hidden bg-forest-deep"
    >
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        className="absolute inset-0 flex touch-pan-y transition-transform ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
        style={{
          transform:
            slide === "film"
              ? "translate3d(0, 0, 0)"
              : "translate3d(-100%, 0, 0)",
          transitionDuration: motion === "reduce" ? "0ms" : `${TRANSITION_MS}ms`,
        }}
      >
        <HeroFilmSlide
          active={slide === "film"}
          phase={filmPhase}
          videoRef={videoRef}
          progressRef={progressRef}
          onPlay={handlePlay}
          onPlaying={handlePlaying}
          onPause={handlePause}
          onWaiting={handleWaiting}
          onError={handleError}
          onTimeUpdate={handleTimeUpdate}
          onContinue={showPhotograph}
        />

        <HeroPhotographSlide
          active={slide === "photograph"}
          onShowFilm={showFilm}
        />
      </div>

      <nav
        aria-label="Hero slides"
        className="absolute right-4 top-24 z-30 flex items-center gap-2 sm:right-6 sm:top-28 lg:right-10"
      >
        <p className="mr-1 select-none text-[9px] uppercase tracking-[0.28em] text-ivory/55">
          <span className="tabular-nums text-ivory/80">
            {slide === "film" ? "01" : "02"}
          </span>
          <span aria-hidden="true" className="px-1 text-ivory/35">
            /
          </span>
          <span aria-hidden="true" className="tabular-nums">
            02
          </span>
        </p>

        <button
          type="button"
          onClick={showFilm}
          disabled={slide === "film"}
          aria-label="Previous slide: the resort film"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 bg-forest-deep/25 text-ivory/85 backdrop-blur-[2px] transition-colors duration-300 enabled:hover:border-gold enabled:hover:text-gold disabled:cursor-default disabled:border-ivory/10 disabled:text-ivory/25"
        >
          <ChevronLeft
            aria-hidden="true"
            strokeWidth={1.3}
            className="h-4 w-4"
          />
        </button>

        <button
          type="button"
          onClick={showPhotograph}
          disabled={slide === "photograph"}
          aria-label="Next slide: the resort photograph"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 bg-forest-deep/25 text-ivory/85 backdrop-blur-[2px] transition-colors duration-300 enabled:hover:border-gold enabled:hover:text-gold disabled:cursor-default disabled:border-ivory/10 disabled:text-ivory/25"
        >
          <ChevronRight
            aria-hidden="true"
            strokeWidth={1.3}
            className="h-4 w-4"
          />
        </button>
      </nav>

      <p aria-live="polite" className="sr-only">
        {slide === "film"
          ? "Showing the resort film"
          : "Showing the resort photograph"}
      </p>
    </section>
  );
}
