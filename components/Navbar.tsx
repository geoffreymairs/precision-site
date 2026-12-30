"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navServices as serviceLinks } from "@/lib/site";
import ServicesMegaMenu from "@/components/ServicesMegaMenu";

const linkBase =
  "relative px-3 py-2 rounded-md text-sm font-semibold uppercase tracking-wide transition-colors hover:text-amber-400";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownClosed, setDropdownClosed] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const close = () => setMobileOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const desktop = window.matchMedia("(min-width: 768px)");
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  const activeClass = (active: boolean) =>
    active
      ? "text-amber-400 after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-0.5 after:bg-amber-400"
      : "text-stone-200";

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[border-color,box-shadow] duration-300 ${
        scrolled ? "border-stone-800 shadow-lg shadow-black/30" : "border-transparent"
      } ${
        mobileOpen
          ? "max-md:fixed max-md:inset-0 max-md:z-[70] max-md:flex max-md:flex-col bg-stone-950 md:bg-stone-950/95 md:backdrop-blur-md"
          : "bg-stone-950/95 backdrop-blur-md"
      }`}
    >
      <div className="w-full max-w-[76rem] mx-auto px-4 sm:px-6 lg:px-8 max-md:flex max-md:flex-col max-md:flex-1 max-md:min-h-0">
        <div
          className={`flex flex-shrink-0 items-center justify-between gap-4 transition-all duration-300 ${
            scrolled ? "h-16" : "h-16 lg:h-24"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-3 min-w-0"
            onClick={() => setMobileOpen(false)}
          >
            <Image
              src="/images/cropped-512.png"
              alt="Precision Digger Worx logo"
              width={125}
              height={125}
              className={`rounded-full ring-2 ring-amber-500/80 transition-all duration-300 ${
                scrolled ? "w-10 h-10" : "w-10 h-10 lg:w-16 lg:h-16"
              }`}
            />
  <span className="flex w-fit flex-col leading-none">
  <span className="font-display font-extrabold uppercase text-white text-sm sm:text-lg leading-none sm:leading-none tracking-tight">
  Precision Digger Worx
  </span>
  <span className="hidden sm:flex justify-between text-sm leading-none font-semibold uppercase tracking-[0.13em] text-amber-400 mt-1.5">
  <span>Excavation</span>
  <span aria-hidden="true">·</span>
  <span>Hawke&apos;s Bay</span>
  </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main" className="hidden md:flex self-stretch items-center gap-1">
            <Link href="/" className={`${linkBase} ${activeClass(pathname === "/")}`}>
              Home
            </Link>

            {/* Services mega menu; full header height so the pointer stays inside while moving to the panel */}
            <div
              className="group flex h-full items-center"
              data-closed={dropdownClosed || undefined}
              onMouseLeave={() => setDropdownClosed(false)}
            >
              <button
                type="button"
                aria-haspopup="true"
                onFocus={() => setDropdownClosed(false)}
                className={`${linkBase} flex items-center gap-1 ${activeClass(pathname.startsWith("/services"))}`}
              >
                Services
                <svg
                  className="w-3.5 h-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180 group-data-[closed]:!rotate-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Mega menu panel, positioned against the sticky header so it spans full width */}
              <div className="absolute inset-x-0 top-full opacity-0 invisible -translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-data-[closed]:!invisible group-data-[closed]:!opacity-0 transition-all duration-200">
                <ServicesMegaMenu
                  isActive={isActive}
                  onNavigate={(e) => {
                    setDropdownClosed(true);
                    e.currentTarget.blur();
                  }}
                />
              </div>
            </div>

            <Link href="/gallery" className={`${linkBase} ${activeClass(pathname === "/gallery")}`}>
              Gallery
            </Link>
            <Link href="/contact" className={`${linkBase} ${activeClass(pathname === "/contact")}`}>
              Contact
            </Link>
          </nav>

          {/* Right side */}
          <div className="flex flex-shrink-0 items-center gap-1 sm:gap-2">
            <a
              href="tel:0226491618"
              aria-label="Call Billy on 022 649 1618"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm px-3 min-[400px]:px-4 py-2.5 rounded-md transition-colors whitespace-nowrap"
            >
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="hidden min-[400px]:inline sm:hidden">Call</span>
              <span className="hidden sm:inline">Call 022 649 1618</span>
            </a>

            {/* Hamburger */}
            <button
              type="button"
              className="md:hidden p-2 rounded-md text-white hover:bg-stone-800 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-controls="mobile-menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <nav
            id="mobile-menu"
            aria-label="Mobile"
            className="md:hidden flex-1 min-h-0 flex flex-col border-t border-stone-800 overflow-y-auto overscroll-contain"
          >
            <div className="flex flex-col py-2">
              <Link
                href="/"
                aria-current={pathname === "/" ? "page" : undefined}
                className={`px-1 py-[clamp(2px,calc((100dvh_-_560px)/18),10px)] font-display font-extrabold uppercase tracking-tight text-lg transition-colors hover:text-amber-400 ${
                  pathname === "/" ? "text-amber-400" : "text-white"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                Home
              </Link>

              <div className="py-2">
                <p className="px-1 pb-2 text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">Services</p>
                <ul className="flex flex-col border-t border-stone-800">
                  {serviceLinks.map((link) => (
                    <li key={link.href} className="border-b border-stone-800">
                      <Link
                        href={link.href}
                        aria-current={isActive(link.href) ? "page" : undefined}
                        className={`flex items-center gap-2 px-1 py-[clamp(2px,calc((100dvh_-_560px)/18),10px)] text-[15px] leading-snug font-medium transition-colors hover:text-amber-400 ${
                          isActive(link.href) ? "text-amber-400" : "text-stone-200"
                        }`}
                        onClick={() => setMobileOpen(false)}
                      >
                        <span aria-hidden="true" className="w-1.5 h-1.5 flex-shrink-0 bg-amber-500" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {[
                { href: "/gallery", label: "Gallery" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={`px-1 py-[clamp(2px,calc((100dvh_-_560px)/18),10px)] font-display font-extrabold uppercase tracking-tight text-lg transition-colors hover:text-amber-400 ${
                    pathname === link.href ? "text-amber-400" : "text-white"
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="mt-auto pt-2 pb-[calc(1rem+env(safe-area-inset-bottom))]">
              <a
                href="tel:0226491618"
                className="flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-3.5 rounded-md transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call Billy 022 649 1618
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
