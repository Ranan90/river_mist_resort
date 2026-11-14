"use client";

import { Play } from "lucide-react";
import type { RefObject } from "react";

import { siteConfig } from "@/lib/site";
import type { FilmPhase } from "@/types";

type HeroFilmSlideProps = {
  /** The slide currently occupying the viewport. */
  active: boolean;
  phase: FilmPhase;
  videoRef: RefObject<HTMLVideoElement | null>;
  progressRef: RefObject<HTMLDivElement | null>;
  onPlay: () => void;
  onPlaying: () => void;
  onPause: () => void;
  onWaiting: () => void;
  onError: () => void;
  onTimeUpdate: () => void;
  onContinue: () => void;
};

/**
 * First hero slide: the client's full-length film, full-bleed.
 *
 * The video is muted, plays inline, loops the complete original file and keeps
 * playing independently of which slide is on screen. Nothing about this slide
 * waits for the film to end; the visitor can move to the photograph whenever
 * they choose.
 */
export function HeroFilmSlide({
  active,
  phase,
  videoRef,
  progressRef,
  onPlay,
  onPlaying,
  onPause,
  onWaiting,
  onError,
  onTimeUpdate,
  onContinue,
}: HeroFilmSlideProps) {
  const showPlay = phase === "paused";
  const showError = phase === "error";
  const showLoading = phase === "loading" && !showError;

  return (
    <div
      inert={!active}
      aria-hidden={!active}
      className="relative h-full w-full shrink-0 overflow-hidden bg-forest-deep"
    >
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="metadata"
        poster={siteConfig.assets.heroPoster}
        aria-hidden="true"
        tabIndex={-1}
        disablePictureInPicture
        onPlaying={onPlaying}
        onPause={onPause}
        onWaiting={onWaiting}
        onError={onError}
        onTimeUpdate={onTimeUpdate}
        className="absolute inset-0 h-full w-full object-cover object-center"
      >
        <source src={siteConfig.assets.heroVideo} type="video/mp4" />
      </video>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-forest/70 via-forest/15 to-forest/85"
      />
      <div aria-hidden="true" className="hero-vignette absolute inset-0" />

      <div className="container-page relative z-10 flex h-full items-end pb-24 pt-36 sm:pb-28 lg:pb-32">
        <div className="max-w-2xl">
          <p
            className="eyebrow hero-rise text-gold"
            style={{ animationDelay: "120ms" }}
          >
            <span aria-hidden="true" className="h-px w-8 bg-gold/70" />
            Nilambur · Kerala
          </p>

          <h1
            id="hero-heading"
            className="hero-rise mt-5 font-display text-[clamp(1.9rem,3.4vw,3rem)] font-light leading-[1.06] tracking-[-0.01em] text-ivory"
            style={{ animationDelay: "240ms" }}
          >
            A tranquil <span className="italic">riverside</span> retreat.
          </h1>

          <p
            className="hero-rise mt-4 max-w-sm text-[12px] leading-[1.8] tracking-[0.01em] text-ivory/65 sm:text-[13px]"
            style={{ animationDelay: "380ms" }}
          >
            Executive rooms and riverside calm on the banks of the
            Kuthirapuzha, in the Land of Teaks.
          </p>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to discover RiverMist"
        className="hero-rise absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-2 sm:bottom-7 sm:gap-3"
        style={{ animationDelay: "620ms" }}
      >
        <span className="text-[8px] uppercase tracking-[0.4em] text-ivory/75 sm:text-[9px]">
          Scroll
        </span>
        <span aria-hidden="true" className="scroll-rail h-9 sm:h-14" />
      </a>

      <div
        aria-hidden={!showLoading}
        className={`pointer-events-none absolute bottom-6 right-5 z-20 flex items-center gap-2.5 transition-opacity duration-500 sm:bottom-8 sm:right-8 ${
          showLoading ? "opacity-100" : "opacity-0"
        }`}
      >
        <span
          aria-hidden="true"
          className="h-3 w-3 animate-spin rounded-full border border-ivory/25 border-t-gold"
        />
        <span className="text-[9px] uppercase tracking-[0.3em] text-ivory/70">
          Loading film
        </span>
      </div>

      {showPlay || showError ? (
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-6">
          <div className="pointer-events-auto flex flex-col items-center text-center">
            {showError ? (
              <>
                <p role="alert" className="font-display text-2xl text-ivory">
                  The film could not be loaded.
                </p>
                <p className="mt-3 max-w-xs text-xs leading-relaxed text-ivory/60">
                  You can continue to the view that follows.
                </p>
                <button
                  type="button"
                  onClick={onContinue}
                  className="mt-6 inline-flex items-center gap-2 border border-ivory/35 px-6 py-3 text-[9px] uppercase tracking-[0.3em] text-ivory transition-colors duration-300 hover:border-gold hover:text-gold"
                >
                  Continue
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onPlay}
                className="group flex flex-col items-center gap-4"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-ivory/45 bg-forest-deep/30 backdrop-blur-[2px] transition-colors duration-500 group-hover:border-gold group-hover:bg-forest-deep/50 sm:h-20 sm:w-20">
                  <Play
                    aria-hidden="true"
                    strokeWidth={1}
                    className="ml-0.5 h-5 w-5 fill-ivory text-ivory sm:h-6 sm:w-6"
                  />
                </span>
                <span className="text-[9px] uppercase tracking-[0.32em] text-ivory/75 transition-colors duration-300 group-hover:text-ivory sm:text-[10px]">
                  Play the film
                </span>
              </button>
            )}
          </div>
        </div>
      ) : null}

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[2px] bg-ivory/10 transition-opacity duration-500 ${
          phase === "playing" ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left scale-x-0 bg-gold/80"
        />
      </div>
    </div>
  );
}
