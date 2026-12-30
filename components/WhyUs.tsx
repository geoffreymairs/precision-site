const reasons = [
  {
    icon: "M13 10V3L4 14h7v7l9-11h-7z",
    title: "Prompt Customer Service",
    description:
      "Fast response from first enquiry through to quote and job completion. We respect your time and your project timeline.",
  },
  {
    icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
    title: "Precision & Experience",
    description:
      "Established 2020 and growing. Our team brings deep knowledge of local soil, terrain, and conditions across Hawke's Bay.",
  },
  {
    icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    title: "Competitive Rates",
    description:
      "Affordable and transparent pricing with no surprises. Outstanding value for the quality and reliability we deliver.",
  },
  {
    icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064",
    title: "Full Site Cleanup",
    description:
      "We leave every site as clean as we found it - often better. No mess left behind, no loose ends.",
  },
  {
    icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
    title: "Residential & Commercial",
    description:
      "From small backyard jobs to large commercial earthworks. No project is too big or too small.",
  },
  {
    icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
    title: "Local & Trusted",
    description:
      "Based in Puketapu, we're part of the Hawke's Bay community. Our reputation is built on quality work and word of mouth.",
  },
];

export default function WhyUs() {
  return (
    <section className="bg-white py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-end mb-12 lg:mb-16">
          <div>
            <p className="flex items-center gap-3 text-amber-600 text-sm font-bold uppercase tracking-[0.18em] mb-3">
              <span className="w-8 h-0.5 bg-amber-500" aria-hidden="true" />
              Why Choose Us
            </p>
            <h2 className="text-4xl sm:text-5xl font-black uppercase text-stone-950 text-balance">
              Why Precision <span className="text-amber-600">Digger Worx?</span>
            </h2>
          </div>
          <p className="text-stone-600 text-lg leading-relaxed lg:pb-1 text-pretty">
            We take pride in delivering reliable, high-quality earthworks from
            first call to final cleanup.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="group relative flex flex-col gap-4 p-7 bg-stone-50 rounded-xl ring-1 ring-stone-200 hover:ring-stone-950 hover:bg-white hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-12 h-12 bg-stone-950 text-amber-400 rounded-lg flex items-center justify-center group-hover:bg-amber-500 group-hover:text-stone-950 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={reason.icon} />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-extrabold uppercase text-stone-950 mb-2">{reason.title}</h3>
                <p className="text-stone-600 text-[15px] leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
