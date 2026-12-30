export default function TopBar() {
  return (
    <div className="bg-amber-500 py-2 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 text-sm text-stone-950">
        <p className="hidden sm:block font-semibold uppercase tracking-wider text-xs">
          Fully equipped &amp; ready to work
          <span className="mx-2 opacity-50" aria-hidden="true">/</span>
          Napier · Hastings · Hawke&apos;s Bay
        </p>
        <a
          href="tel:0226491618"
          className="flex items-center gap-2 font-bold hover:underline underline-offset-4 ml-auto sm:ml-0"
        >
          <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          Call: 022 649 1618
        </a>
      </div>
    </div>
  );
}
