import Image from "next/image";
import Link from "next/link";
import { navServices as services, PHONE_DISPLAY, PHONE_TEL, EMAIL } from "@/lib/site";

function PhoneIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function ArrowIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function FooterCta() {
  return (
    <section
      aria-labelledby="footer-cta-heading"
      className="relative overflow-hidden bg-stone-900 border-t-4 border-amber-500"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04] bg-[repeating-linear-gradient(135deg,#fff_0_1px,transparent_1px_14px)]"
      />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <div className="max-w-2xl">
          <p className="flex items-center gap-3 text-amber-400 font-bold uppercase text-xs tracking-[0.2em] mb-4">
            <span className="h-0.5 w-8 bg-amber-500" aria-hidden="true" />
            Free quotes across Hawke&apos;s Bay
          </p>
          <h2
            id="footer-cta-heading"
            className="font-display text-white font-extrabold uppercase text-3xl sm:text-4xl md:text-5xl leading-[1.02] tracking-tight text-balance"
          >
            Need a digger for your <span className="text-amber-400">next project?</span>
          </h2>
          <p className="mt-5 text-stone-300 text-base md:text-lg leading-relaxed text-pretty">
            Reliable, tidy excavation and earthworks across Napier, Hastings and the wider
            Hawke&apos;s Bay. Tell us about the job and Billy will get back to you fast.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0">
          <Link
            href="/#quote"
            className="group inline-flex items-center justify-center gap-3 bg-amber-500 hover:bg-amber-400 text-stone-950 font-display font-extrabold uppercase tracking-wide px-8 py-4 rounded-lg text-base shadow-lg shadow-amber-500/20 transition-colors"
          >
            Get a free quote
            <ArrowIcon className="size-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <a
            href={PHONE_TEL}
            className="inline-flex items-center justify-center gap-3 border border-stone-600 hover:border-amber-500 text-white hover:text-amber-400 font-bold px-8 py-4 rounded-lg text-base transition-colors"
          >
            <PhoneIcon />
            {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="flex items-center gap-3 text-amber-400 font-bold uppercase text-xs tracking-[0.2em] mb-6">
      <span className="h-0.5 w-6 bg-amber-500" aria-hidden="true" />
      {children}
    </h3>
  );
}

export default function Footer() {
  return (
    <>
      <FooterCta />
      <footer className="bg-stone-950 text-stone-400">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
            {/* Brand */}
            <div className="md:col-span-2 lg:col-span-5 lg:pr-8">
              <div className="flex items-center gap-4 mb-6">
                <Image
                  src="/images/cropped-512.png"
                  alt="Precision Digger Worx logo"
                  width={76}
                  height={76}
                  className="rounded-full ring-2 ring-amber-500 ring-offset-4 ring-offset-stone-950"
                />
                <div>
                  <p className="font-display text-white font-extrabold uppercase text-2xl leading-none tracking-tight">
                    Precision
                    <br />
                    Digger Worx
                  </p>
                  <p className="mt-2 text-amber-400 text-xs font-bold uppercase tracking-[0.2em]">
                    Est. 2020
                  </p>
                </div>
              </div>
              <p className="text-sm leading-relaxed max-w-sm mb-8">
                Operated digger hire, earthmoving and excavation across Napier,
                Hastings and the Hawke&apos;s Bay region.
              </p>
              <a
                href={PHONE_TEL}
                className="inline-flex items-center gap-3 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-6 py-3.5 rounded-lg text-base transition-colors"
              >
                <PhoneIcon />
                Call {PHONE_DISPLAY}
              </a>
            </div>

            {/* Services */}
            <nav aria-label="Footer services" className="lg:col-span-4">
              <ColumnHeading>Services</ColumnHeading>
              <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-x-6 gap-y-3">
                {services.map((s) => (
                  <li key={s.href}>
                    <Link
                      href={s.href}
                      className="group inline-flex items-center gap-2.5 text-sm text-stone-300 hover:text-white transition-colors"
                    >
                      <ArrowIcon className="size-3.5 text-amber-500 transition-transform duration-200 group-hover:translate-x-1" />
                      <span className="border-b border-transparent group-hover:border-amber-500/60 transition-colors">
                        {s.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Contact */}
            <div className="lg:col-span-3">
              <ColumnHeading>Contact</ColumnHeading>
              <div className="pb-6 mb-6 border-b border-stone-800">
                <p className="text-stone-500 text-xs uppercase tracking-[0.15em] mb-2">Call Billy</p>
                <a
                  href={PHONE_TEL}
                  className="font-display text-white font-extrabold text-2xl md:text-3xl tracking-tight hover:text-amber-400 transition-colors"
                >
                  {PHONE_DISPLAY}
                </a>
              </div>
              <ul className="flex flex-col gap-5 text-sm">
                <li className="flex gap-3">
                  <span className="mt-0.5 text-amber-500">
                    <MailIcon />
                  </span>
                  <div className="min-w-0">
                    <p className="text-stone-500 text-xs uppercase tracking-[0.15em] mb-1">Email</p>
                    <a href={`mailto:${EMAIL}`} className="text-stone-300 hover:text-amber-400 transition-colors break-all">
                      {EMAIL}
                    </a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 text-amber-500">
                    <PinIcon />
                  </span>
                  <div>
                    <p className="text-stone-500 text-xs uppercase tracking-[0.15em] mb-1">Address</p>
                    <address className="not-italic text-stone-300 leading-relaxed">
                      Dartmoor Road
                      <br />
                      Puketapu 4186
                      <br />
                      Hawke&apos;s Bay
                    </address>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-stone-800/80 bg-black/30">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-xs text-stone-500 text-center md:text-left">
            <p className="flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1">
              <span>© {new Date().getFullYear()} Precision Digger Worx Ltd. All rights reserved.</span>
              <span aria-hidden="true" className="text-stone-700">|</span>
              <Link href="/privacy" className="hover:text-amber-400 transition-colors">
                Privacy Policy
              </Link>
            </p>
            <p className="uppercase tracking-[0.15em] text-stone-600">Napier · Hastings · Hawke&apos;s Bay</p>
            <p>
              Website managed by{" "}
              <a
                href="https://www.catchie.nz/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-400 hover:text-amber-400 transition-colors"
              >
                Catchie
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
