"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Heart, Menu, X } from "lucide-react";
import VassgoLogo from "./VassgoLogo";

const tabs = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "/about" },
  { label: "Projects", href: "#schemes" },
  { label: "Contact Us", href: "#contact" },
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black";

export default function BrokerNavbar({
  pathname,
  rentalPortalHref,
  favoritesCount,
}: {
  pathname: string;
  rentalPortalHref: string;
  favoritesCount: number;
}) {
  const [active, setActive] = useState(pathname === "/about" ? 1 : 0);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const navbarRow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = tabs.map(({ href }) =>
      href.startsWith("#") ? document.getElementById(href.slice(1)) : null
    );
    let frame = 0;

    function syncActiveSection() {
      frame = 0;
      const cutoff = (navbarRow.current?.getBoundingClientRect().bottom ?? 0) + 28;
      const page = document.documentElement;
      if (
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= page.scrollHeight - 2
      ) {
        setActive(tabs.length - 1);
        return;
      }

      let visible = 0;
      sections.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top <= cutoff) visible = index;
      });
      setActive(visible);
    }

    function scheduleSync() {
      if (!frame) frame = window.requestAnimationFrame(syncActiveSection);
    }

    const resizeObserver = new ResizeObserver(scheduleSync);
    resizeObserver.observe(document.body);
    syncActiveSection();
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("modal-open", open);
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [open]);

  const current = pathname === "/about" ? 1 : active;
  const sectionHref = (href: string) =>
    pathname !== "/" && href.startsWith("#") ? `/${href}` : href;
  const linkFor = (href: string) =>
    pathname === "/" && href.startsWith("#") ? "a" : Link;

  const secondaryLink = (
    <Link
      href={sectionHref("#contact")}
      onClick={() => setOpen(false)}
      className={`pill-btn-secondary whitespace-nowrap px-4 py-2 text-[15px] ${focusRing}`}
    >
      Contact sales
    </Link>
  );

  const primaryLink = (
    <Link
      href={rentalPortalHref}
      onClick={() => setOpen(false)}
      className={`pill-btn-primary whitespace-nowrap px-5 py-2.5 text-[15px] ${focusRing}`}
    >
      Find rented home
    </Link>
  );

  return (
    <header
      className="sticky top-0 z-50 border-b border-hairline-soft bg-canvas/95 backdrop-blur-sm"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div
        ref={navbarRow}
        className="mx-auto flex min-h-[64px] max-w-content items-center justify-between gap-4 px-4 sm:px-6 lg:px-10"
      >
        <div className="flex items-center gap-6 lg:gap-8">
          <Link
            href="/"
            aria-label="Property Clinic home"
            onClick={() => setOpen(false)}
            className={`shrink-0 rounded-md py-1 ${focusRing}`}
          >
            <VassgoLogo size="navbar" variant="full" eager />
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 tablet:flex"
          >
            {tabs.map(({ label, href }, index) => {
              const TabLink = linkFor(href);
              const isSelected = current === index;
              return (
                <TabLink
                  key={href}
                  href={sectionHref(href)}
                  aria-current={
                    isSelected ? (pathname === "/" ? "location" : "page") : undefined
                  }
                  onClick={() => setOpen(false)}
                  className={`rounded-full px-4 py-2 text-[15px] leading-snug whitespace-nowrap transition-colors ${
                    isSelected
                      ? "bg-surface-soft font-[480] text-ink"
                      : "font-[340] text-ink hover:bg-surface-soft"
                  } ${focusRing}`}
                >
                  {label}
                </TabLink>
              );
            })}
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <Link
            href="/app/tenant/shortlist"
            aria-label="Saved favorites"
            onClick={() => setOpen(false)}
            className={`icon-btn-circular relative ${focusRing}`}
          >
            <Heart
              size={18}
              fill={favoritesCount > 0 ? "currentColor" : "none"}
              aria-hidden="true"
            />
            {favoritesCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 min-w-5 rounded-full bg-primary px-1 text-center font-mono text-[10px] font-medium leading-5 text-on-primary">
                {favoritesCount}
              </span>
            )}
          </Link>

          <div className="hidden items-center gap-2 sm:flex">
            {secondaryLink}
            {primaryLink}
          </div>

          <button
            ref={menuButton}
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="broker-mobile-navigation"
            onClick={() => setOpen((previous) => !previous)}
            className={`icon-btn-circular tablet:hidden ${focusRing}`}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Full-canvas monochrome mobile overlay */}
      {open && (
        <div
          id="broker-mobile-navigation"
          className="fixed inset-x-0 top-[64px] bottom-0 z-40 flex flex-col justify-between overflow-y-auto bg-canvas px-6 py-8 tablet:hidden"
        >
          <nav aria-label="Mobile navigation" className="space-y-2">
            {tabs.map(({ label, href }, index) => {
              const TabLink = linkFor(href);
              const isSelected = current === index;
              return (
                <TabLink
                  key={href}
                  href={sectionHref(href)}
                  onClick={() => setOpen(false)}
                  aria-current={
                    isSelected ? (pathname === "/" ? "location" : "page") : undefined
                  }
                  className={`block rounded-full px-5 py-3.5 text-[22px] tracking-[-0.01em] transition-colors ${
                    isSelected
                      ? "bg-primary font-[480] text-on-primary"
                      : "font-[340] text-ink hover:bg-surface-soft"
                  } ${focusRing}`}
                >
                  {label}
                </TabLink>
              );
            })}
          </nav>

          <div className="mt-10 flex flex-col gap-3 border-t border-hairline-soft pt-6">
            <Link
              href={sectionHref("#contact")}
              onClick={() => setOpen(false)}
              className={`pill-btn-secondary w-full justify-center ${focusRing}`}
            >
              Contact sales
            </Link>
            <Link
              href={rentalPortalHref}
              onClick={() => setOpen(false)}
              className={`pill-btn-primary w-full justify-center ${focusRing}`}
            >
              Find rented home
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
