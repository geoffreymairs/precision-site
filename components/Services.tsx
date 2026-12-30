import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Driveway Prep",
    description:
      "Driveway excavation, base preparation and compaction for concrete, gravel and chip seal driveways. A solid base that lasts.",
    image: "/images/422f472a-27f3-40bb-9eb6-d2e7f8d7778a.jpg",
    alt: "Finished gravel driveway with roller compactor at residential property",
    href: "/services/driveways",
  },
  {
    title: "Residential Excavation",
    description:
      "House sites, foundations, retaining wall digs and residential earthworks, dug accurately to plan and left tidy.",
    image: "/images/excavation1.jpeg",
    alt: "Excavator digging a residential house site",
    href: "/services/excavation",
  },
  {
    title: "Land & Section Prep",
    description:
      "Section clearing, site levelling and building platforms for new builds and lifestyle blocks, including vegetation and spoil removal.",
    image: "/images/IMG20240924151517-scaled.jpg",
    alt: "CAT mini excavator levelling a rural section with Hawke's Bay hills in the background",
    href: "/services/land-section-prep",
  },
  {
    title: "Pool Digouts",
    description:
      "In-ground and plunge pool excavation for homeowners and pool builders. Accurate digs to plan, spoil removed or spread on site.",
    image: "/images/excavation7.jpeg",
    alt: "Excavated pit with a Yanmar excavator working below and a CAT excavator above",
    href: "/services/pool-digouts",
  },
  {
    title: "Demolition & Removal",
    description:
      "Sheds, garages, old driveways, paths and slabs broken out and carted away, with the site left clean for the next stage.",
    image: "/images/excavation2.jpeg",
    alt: "CAT excavator carrying out demolition and loading debris into a tip truck beside a house",
    href: "/services/demolition",
  },
  {
    title: "Trenching & Drainage",
    description:
      "Trenching for water, power and cable, plus stormwater drainage, soak holes, subsoil and french drains.",
    image: "/images/1-pdw.jpeg",
    alt: "Service trench dug along a property",
    href: "/services/trenching",
  },
  {
    title: "Foundations",
    description:
      "Solid foundations for new builds and extensions. We work closely with builders, architects, and engineers throughout.",
    image: "/images/b8eb9784-d8fa-4293-8a14-f07d01c02038.jpg",
    alt: "Excavator working on coastal foundation site",
    href: "/services/foundations",
  },
  {
    title: "Concrete Preparation",
    description:
      "Precision site preparation for concrete pours. Laser-level accuracy, correct base compaction, and full site cleanup.",
    image: "/images/1CE0716F_IMG_5195-copy-scaled.webp",
    alt: "Laser level survey equipment for concrete slab preparation",
    href: "/services/concrete-prep",
  },
  {
    title: "Auger Work",
    description:
      "Efficient hole drilling for fence posts, piles, and structures. The right attachment, used precisely where you need it.",
    image: "/images/IMG20250304100030-scaled.jpg",
    alt: "CAT mini excavator with auger attachment drilling fence post holes",
    href: "/services/auger-work",
  },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-stone-100 py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-end mb-12 lg:mb-16">
          <div>
            <p className="flex items-center gap-3 text-amber-600 text-sm font-bold uppercase tracking-[0.18em] mb-3">
              <span className="w-8 h-0.5 bg-amber-500" aria-hidden="true" />
              What We Do
            </p>
            <h2 className="text-4xl sm:text-5xl font-black uppercase text-stone-950">
                  Our <span className="text-amber-600">Services</span>
            </h2>
          </div>
          <p className="text-stone-600 text-lg leading-relaxed lg:pb-1 text-pretty">
            Excavation and earthworks across Napier, Hastings and the
            Hawke&apos;s Bay region. Whatever the job, we have the
            machine and the experience to get it done.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="group flex flex-col bg-white rounded-xl overflow-hidden ring-1 ring-stone-200 hover:ring-stone-950 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-stone-200">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent" />
                <span className="absolute left-0 bottom-0 h-1 w-0 bg-amber-500 group-hover:w-full transition-all duration-500" aria-hidden="true" />
              </div>
              {/* Text */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-extrabold uppercase text-stone-950 text-xl mb-2">
                  {service.title}
                </h3>
                <p className="text-stone-600 text-[15px] leading-relaxed flex-1">
                  {service.description}
                </p>
                <p className="mt-5 flex items-center justify-between text-stone-950 text-sm font-bold uppercase tracking-wide">
                  Learn more
                  <span className="w-9 h-9 rounded-full bg-stone-100 group-hover:bg-amber-500 flex items-center justify-center transition-colors">
                    <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </span>
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            href="/contact"
            className="inline-block bg-stone-950 hover:bg-amber-500 hover:text-stone-950 text-white font-bold uppercase tracking-wide px-10 py-4 rounded-lg text-lg transition-colors"
          >
            Get a Free Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
