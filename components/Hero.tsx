import Image from "next/image";
import QuoteForm from "@/components/QuoteForm";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

const serviceList = [
  "Driveways",
  "Residential excavation",
  "Land & section prep",
  "Pool digouts",
  "Demolition & removal",
  "Trenching & drainage",
];

const heroTrust = ["Same-day replies", "Napier & Hastings based"];

export const trustIndicators = [
  {
    label: "Local Hawke's Bay operator",
    icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z",
  },
  {
    label: "Reliable & tidy work",
    icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  },
  {
    label: "Residential & small commercial",
    icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
  },
  {
    label: "Established 2020",
    icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-stone-950 lg:flex lg:flex-col lg:h-[calc(100svh-133px)] lg:min-h-[600px]">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/IMG20240924151517-scaled.jpg"
          alt="CAT mini excavator grading a rural site with Hawke's Bay hills in the background"
          fill
          sizes="100vw"
          quality={75}
          className="object-cover object-[60%_center]"
          preload
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/85 to-stone-950/40 lg:from-stone-950/95 lg:from-15% lg:via-stone-950/55 lg:via-50% lg:to-stone-950/5" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-stone-950 to-transparent" />
      </div>

      <div className="w-full max-w-[76rem] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-16 sm:pb-16 lg:flex-1 lg:min-h-0 lg:flex lg:items-center lg:py-[3vh]">
        <div className="w-full grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-12 items-center">
          <div className="animate-rise">
            <p className="inline-flex items-center gap-2 bg-amber-500/10 ring-1 ring-amber-500/40 text-amber-400 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] px-3 py-1.5 rounded-none mb-5">
              <span className="w-1.5 h-1.5 rounded-none bg-amber-400" aria-hidden="true" />
              Napier · Hastings · Hawke&apos;s Bay
            </p>
            <h1 className="font-black uppercase text-white text-[2.6rem] sm:text-6xl lg:text-[clamp(2.75rem,7vh,4.5rem)] mb-6 lg:mb-[2.5vh] text-balance">
              Excavation &amp; Earthworks,{" "}
              <span className="text-amber-400">Napier &amp; Hastings</span>
            </h1>

            <p className="text-stone-200 text-base sm:text-xl leading-relaxed mb-6 max-w-xl text-pretty">
              Driveway prep, section prep, pool digouts, demolition and trenching.{" "}
              <span className="text-white font-semibold">Billy operates every job.</span>
            </p>

            <ul className="flex flex-wrap gap-x-5 gap-y-2 mb-7" aria-label="Why customers choose us">
              {heroTrust.map((label) => (
                <li key={label} className="flex items-center gap-2 text-sm text-stone-200">
                  <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                  {label}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={PHONE_TEL}
                className="group inline-flex items-center justify-center gap-3 bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold px-6 sm:px-8 py-4 rounded-lg text-lg sm:text-xl transition-all shadow-xl shadow-amber-500/20 hover:-translate-y-0.5"
              >
                <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call Billy {PHONE_DISPLAY}
              </a>
              <a
                href="#services"
                className="hidden sm:inline-flex items-center justify-center gap-2 border-2 border-white bg-white text-stone-950 hover:bg-stone-200 hover:border-stone-200 font-bold px-6 py-4 rounded-lg transition-colors"
              >
                View services
              </a>
            </div>

            <ul className="hidden sm:grid lg:hidden lg:[@media(min-height:900px)]:grid grid-cols-2 gap-x-6 gap-y-2.5 mt-9 lg:mt-[3vh] max-w-lg" aria-label="Key services">
              {serviceList.map((service) => (
                <li key={service} className="flex items-center gap-3 text-stone-200 text-[15px]">
                  <span className="w-5 h-5 rounded-none bg-amber-500 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-stone-950" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  {service}
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-rise [animation-delay:150ms]">
            <QuoteForm heading="Get a free quote" idPrefix="hero" />
          </div>
        </div>
      </div>

      {/* Trust indicators */}
      <div className="shrink-0 border-t border-stone-800 bg-stone-950/80 backdrop-blur-sm">
        <ul className="max-w-[76rem] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4" aria-label="About Precision Digger Worx">
          {trustIndicators.map((item, i) => (
            <li
              key={item.label}
              className={`flex items-center gap-3 py-5 lg:py-[2vh] ${i % 2 === 1 ? "pl-4 border-l border-stone-800" : "pr-4"} ${
                i > 0 ? "lg:pl-6 lg:border-l lg:border-stone-800" : ""
              } ${i < 2 ? "border-b border-stone-800 lg:border-b-0" : ""}`}
            >
              <span className="w-10 h-10 rounded-lg bg-amber-500 text-stone-950 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                </svg>
              </span>
              <span className="text-white font-semibold text-sm sm:text-base leading-snug">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
