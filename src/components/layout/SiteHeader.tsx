"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { navigation, siteConfig } from "@/lib/site";

function desktopLinkClasses(active: boolean) {
  return `group relative py-2 text-[10px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${
    active
      ? "text-gold"
      : "text-ivory/75 hover:text-ivory focus-visible:text-ivory"
  }`;
}

function NavUnderline({ active = false }: { active?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-500 ease-out ${
        active ? "w-full" : "w-0 group-hover:w-full"
      }`}
    />
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const solid = scrolled || open;

  const onHome = pathname === "/";

  /**
   * Homepage section links (`#about`) only work while the homepage is mounted.
   * From any other route they resolve to `/#about`, and the logo to `/`.
   */
  const resolveHref = (href: string) =>
    href.startsWith("#") && !onHome ? `/${href}` : href;

  const isActive = (href: string) => {
    if (href === "/attractions") {
      return pathname === "/attractions" || pathname.startsWith("/attractions/");
    }

    if (href === "/discover-nilambur") return pathname === "/discover-nilambur";

    if (href === "/gallery") return pathname === "/gallery";

    if (href === "/journal") {
      return pathname === "/journal" || pathname.startsWith("/journal/");
    }

    if (href === "/contact") return pathname === "/contact";

    return false;
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
          solid
            ? "border-white/10 bg-forest/95 backdrop-blur-md"
            : "border-transparent bg-linear-to-b from-forest/60 via-forest/10 to-transparent"
        }`}
      >
        <div className="container-page flex items-center justify-between py-3.5 lg:py-4">
          <Link
            href={onHome ? "#top" : "/"}
            aria-label="RiverMist Resort — home"
            onClick={() => setOpen(false)}
            className="relative z-10 block shrink-0"
          >
            <Image
              src={siteConfig.assets.logo}
              alt="RiverMist Resort"
              width={1119}
              height={1405}
              sizes="(min-width: 1024px) 96px, 72px"
              priority
              className={`w-auto drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)] transition-[height] duration-500 ${
                solid ? "h-12 lg:h-16" : "h-16 lg:h-20"
              }`}
            />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {navigation.map((item) => {
              const href = resolveHref(item.href);
              const active = isActive(item.href);

              return href.startsWith("#") ? (
                <a
                  key={item.href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={desktopLinkClasses(active)}
                >
                  {item.label}
                  <NavUnderline active={active} />
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={href}
                  prefetch={false}
                  aria-current={active ? "page" : undefined}
                  className={desktopLinkClasses(active)}
                >
                  {item.label}
                  <NavUnderline active={active} />
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative z-10 -mr-2 inline-flex h-11 w-11 items-center justify-center text-ivory transition-colors hover:text-gold lg:hidden"
          >
            {open ? (
              <X className="h-6 w-6" strokeWidth={1.25} aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" strokeWidth={1.25} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        inert={!open}
        className={`fixed inset-0 z-40 overflow-y-auto bg-forest transition-[opacity,visibility] duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="flex min-h-svh flex-col px-6 pb-14 pt-24 sm:px-10 sm:pt-28">
          <nav aria-label="Mobile" className="flex flex-col">
            {navigation.map((item, index) => {
              const href = resolveHref(item.href);
              const active = isActive(item.href);

              const content = (
                <>
                  <span
                    className={`font-display text-[2rem] font-light leading-none transition-colors duration-300 group-hover:text-gold sm:text-4xl ${
                      active ? "text-gold" : "text-ivory"
                    }`}
                  >
                    {item.label}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={1.25}
                    className="h-4 w-4 text-gold/60 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </>
              );

              return (
                <div
                  key={item.href}
                  style={{
                    transitionDelay: open ? `${120 + index * 45}ms` : "0ms",
                  }}
                  className={`border-b border-white/10 transition-all duration-500 ${
                    open
                      ? "translate-y-0 opacity-100"
                      : "translate-y-3 opacity-0"
                  }`}
                >
                  {href.startsWith("#") ? (
                    <a
                      href={href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className="group flex items-center justify-between gap-6 py-4"
                    >
                      {content}
                    </a>
                  ) : (
                    <Link
                      href={href}
                      prefetch={false}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className="group flex items-center justify-between gap-6 py-4"
                    >
                      {content}
                    </Link>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="mt-auto pt-12">
            <p className="eyebrow text-gold">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-gold/60"
              />
              Nilambur · Kerala
            </p>
            <p className="mt-4 font-display text-xl italic text-ivory/50">
              On the banks of the Kuthirapuzha.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
