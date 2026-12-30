import Image from "next/image";
import Link from "next/link";
import type { MouseEvent } from "react";
import { navServices, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

const FEATURED_COUNT = 4;

type Props = {
  isActive: (href: string) => boolean;
  onNavigate: (e: MouseEvent<HTMLAnchorElement>) => void;
};

export default function ServicesMegaMenu({ isActive, onNavigate }: Props) {
  const featured = navServices.slice(0, FEATURED_COUNT);
  const more = navServices.slice(FEATURED_COUNT);

  return (
    <div className="border-t border-stone-800 bg-stone-900 shadow-2xl shadow-black/50">
      <div className="max-w-[76rem] mx-auto flex">
        <div className="flex-1 flex flex-col gap-5 px-4 sm:px-6 lg:px-8 py-8">
          <Link
            href="/#services"
            onClick={onNavigate}
            className="group/eyebrow inline-flex w-fit items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-400 hover:text-amber-300 transition-colors"
          >
            Our services
            <svg className="w-3.5 h-3.5 transition-transform group-hover/eyebrow:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>

          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {featured.map((service) => {
              const active = isActive(service.href);
              return (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={`group/tile relative flex aspect-[4/5] overflow-hidden bg-stone-800 ring-1 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                      active ? "ring-amber-500" : "ring-stone-800 hover:ring-amber-500/70"
                    }`}
                  >
                    <Image
                      src={service.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 220px, 45vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover/tile:scale-105"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent" aria-hidden="true" />
                    <span className="relative mt-auto flex w-full items-end justify-between gap-2 p-4">
                      <span className="font-display font-extrabold uppercase leading-tight text-white text-pretty">
                        {service.label}
                      </span>
                      <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center bg-amber-500 text-stone-950 transition-transform group-hover/tile:translate-x-0.5" aria-hidden="true">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      </span>
                    </span>
                    <span
                      className={`absolute bottom-0 left-0 h-1 bg-amber-500 transition-all duration-300 ${
                        active ? "w-full" : "w-0 group-hover/tile:w-full"
                      }`}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <aside className="hidden md:flex w-72 lg:w-80 flex-shrink-0 flex-col bg-stone-950 border-l border-stone-800 px-8 py-8">
          <p className="font-display text-lg font-extrabold uppercase text-white">More services</p>
          <ul className="mt-4 flex flex-col border-t border-stone-800 pt-3">
            {more.map((service) => {
              const active = isActive(service.href);
              return (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={`group/item flex items-center justify-between gap-3 py-2 text-sm transition-colors hover:text-amber-400 ${
                      active ? "text-amber-400" : "text-stone-300"
                    }`}
                  >
                    {service.label}
                    <svg className="w-3.5 h-3.5 opacity-0 -translate-x-1 transition-all group-hover/item:opacity-100 group-hover/item:translate-x-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-auto flex flex-col gap-2 border-t border-stone-800 pt-5">
            <p className="text-sm leading-relaxed text-stone-400">Not sure what you need? Talk to Billy.</p>
            <a
              href={PHONE_TEL}
              className="inline-flex w-fit items-center gap-2 font-display text-xl font-extrabold text-amber-400 hover:text-amber-300 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {PHONE_DISPLAY}
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
