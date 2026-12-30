"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navServices as serviceLinks } from "@/lib/site";

const linkBase =
  "relative px-3 py-2 rounded-md text-sm font-semibold uppercase tracking-wide transition-colors hover:text-amber-400";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownClosed, setDropdownClosed] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  const activeClass = (active: boolean) =>
    active
      ? "text-amber-400 after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-0.5 after:bg-amber-400"
      : "text-stone-200";

  return (
    <header
      className={`sticky top-0 z-50 bg-stone-950/95 backdrop-blur-md border-b transition-all duration-300 ${
        scrolled ? "border-stone-800 shadow-lg shadow-black/30" : "border-transparent"
      }`}
    >
      <div className="max-w-[76rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between gap-4 transition-all duration-300 ${
            scrolled ? "h-16" : "h-16 lg:h-24"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 flex-shrink-0"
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
  <span className="hidden sm:flex justify-between text-sm leading-none font-semibold uppercase tracking-[0.13em] text-amber-400 mt-2.5">
  <span>Excavation</span>
  <span aria-hidden="true">·</span>
  <span>Hawke&apos;s Bay</span>
  </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main" className="hidden md:flex items-center gap-1">
            <Link href="/" className={`${linkBase} ${activeClass(pathname === "/")}`}>
              Home
            </Link>

            {/* Services dropdown */}
            <div
              className="relative group"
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

              {/* Dropdown panel */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-64 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-data-[closed]:!invisible group-data-[closed]:!opacity-0 transition-all duration-200">
                <div className="bg-stone-900 rounded-xl shadow-2xl shadow-black/40 ring-1 ring-stone-800 py-2 overflow-hidden">
                  {serviceLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={(e) => {
                        setDropdownClosed(true);
                        e.currentTarget.blur();
                      }}
                      className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors hover:bg-stone-800 hover:text-amber-400 ${
                        isActive(link.href) ? "text-amber-400 bg-stone-800" : "text-stone-200"
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-sm bg-amber-500 flex-shrink-0" />
                      {link.label}
                    </Link>
                  ))}
                </div>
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
          <div className="flex items-center gap-2">
            <a
              href="tel:0226491618"
              aria-label="Call Billy on 022 649 1618"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm px-4 py-2.5 rounded-md transition-colors whitespace-nowrap"
            >
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="sm:hidden">Call</span>
              <span className="hidden sm:inline">Call 022 649 1618</span>
            </a>

            {/* Hamburger */}
            <button
              type="button"
              className="md:hidden p-2 rounded-md text-white hover:bg-stone-800 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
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
          <nav aria-label="Mobile" className="md:hidden border-t border-stone-800 py-3 flex flex-col gap-1 max-h-[calc(100vh-7rem)] overflow-y-auto">
            <Link
              href="/"
              className="block px-3 py-3 rounded-md text-white font-semibold uppercase tracking-wide text-sm hover:bg-stone-800 hover:text-amber-400 transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              Home
            </Link>

            {/* Services accordion */}
            <div>
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                className="flex items-center justify-between w-full px-3 py-3 rounded-md text-white font-semibold uppercase tracking-wide text-sm hover:bg-stone-800 hover:text-amber-400 transition-colors"
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              >
                Services
                <svg
                  className={`w-4 h-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {mobileServicesOpen && (
                <div className="ml-3 mt-1 flex flex-col gap-0.5 border-l-2 border-amber-500/60 pl-2">
                  {serviceLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`px-3 py-2.5 rounded-md text-sm transition-colors hover:bg-stone-800 hover:text-amber-400 ${
                        isActive(link.href) ? "text-amber-400" : "text-stone-300"
                      }`}
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/gallery"
              className="block px-3 py-3 rounded-md text-white font-semibold uppercase tracking-wide text-sm hover:bg-stone-800 hover:text-amber-400 transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              Gallery
            </Link>
            <Link
              href="/contact"
              className="block px-3 py-3 rounded-md text-white font-semibold uppercase tracking-wide text-sm hover:bg-stone-800 hover:text-amber-400 transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              Contact
            </Link>
            <a
              href="tel:0226491618"
              className="mt-2 flex items-center justify-center gap-2 bg-amber-500 text-stone-950 font-bold py-3 rounded-md"
            >
              Call Billy 022 649 1618
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
