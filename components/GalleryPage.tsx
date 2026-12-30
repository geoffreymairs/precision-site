"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import FeaturedProject, { type FeaturedProjectData } from "@/components/FeaturedProject";

const excavationProject: FeaturedProjectData = {
  title: "Excavation & Siteworks",
  location: "Napier Hill, Hawke's Bay",
  description:
    "Precision Digger Worx carried out large-scale excavation and siteworks for this Napier Hill villa. With the house supported on temporary timber piles, our team excavated the site, shaped the ground, set out footings and thickenings with string lines, and managed spoil removal - all while working carefully around the existing structure and neighbouring boundaries.",
  tags: ["Excavation", "Siteworks", "Demolition", "Footings", "Residential"],
  beforeImages: [],
  afterImages: [
    { src: "/images/excavation1.jpeg", alt: "CAT and Yanmar excavators carrying out large-scale excavation in front of a white villa on Napier Hill" },
    { src: "/images/excavation3.jpeg", alt: "Wide view of the villa on temporary timber piles beside a deep excavated site with survey equipment" },
    { src: "/images/excavation7.jpeg", alt: "Excavated pit with a Yanmar excavator working below and a CAT excavator above" },
    { src: "/images/excavation2.jpeg", alt: "CAT 311F excavator carrying out demolition and loading debris into a tip truck beside the house" },
    { src: "/images/excavation5.jpeg", alt: "Two excavators shaping the excavation with the villa supported on timber piles behind" },
    { src: "/images/excavation4.jpeg", alt: "Excavators forming footings with string lines set out across the prepared site" },
    { src: "/images/excavation6.jpeg", alt: "Excavation in progress with silt fencing installed and machines working near the house" },
    { src: "/images/excavation8.jpeg", alt: "Close excavation alongside the villa foundations with a Yanmar excavator and hand tools" },
  ],
};

const foundationProject: FeaturedProjectData = {
  title: "Foundation Works",
  location: "Hawke's Bay, New Zealand",
  description:
    "Precision Digger Worx prepared this Hawke's Bay site for a new foundation, from the initial cut and excavation through to final ground preparation. Working around established orchards and existing access, the team shaped the site, managed spoil, and left a clean, level base ready for the next stage of construction.",
  tags: ["Foundations", "Excavation", "Site Preparation", "Earthworks", "Residential"],
  beforeImages: [],
  afterImages: [
    { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1-ui9VGX3zT2QHAvlE7IOhun2vBccO57.jpeg", alt: "Wide foundation excavation beside an orchard with an excavator and truck" },
    { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2-AAk8kz1VhyEb4dA9QJ2SK3j1uVB0N8.jpeg", alt: "Level foundation excavation prepared across a grassy Hawke's Bay site" },
    { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4-9WMBskHJjHAV3FsGZUS27OWOVt8IyO.jpeg", alt: "Excavator and truck staged beside a prepared concrete access area" },
    { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5-FmE4ScJVBzkMYJNPkce5uQl70oBPHa.jpeg", alt: "Foundation sub-base and aggregate spread across a freshly excavated site" },
    { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3-5sUbU6zRnnyVhIw4ReZYOns3Bkydo0.jpeg", alt: "Excavator working beside a foundation excavation with aggregate stockpiled nearby" },
  ],
};

const instantLawnProject: FeaturedProjectData = {
  title: "Instant Lawn Installation",
  location: "Hawkes Bay, New Zealand",
  description:
    "Precision Digger Worx was engaged to transform a tired front garden for this Hawke's Bay property. Our team removed the existing overgrown garden and beds, prepared and levelled the ground, then laid fresh ready lawn around the established paver pathways. The result is a clean, low-maintenance green space that instantly lifts the home's street appeal.",
  tags: ["Instant Lawn", "Garden Removal", "Site Preparation", "Landscaping", "Residential"],
  beforeImages: [
    { src: "/images/lawn-before1.jpeg", alt: "Excavator clearing the old garden with bare soil beds around brick paver paths before turf was laid" },
    { src: "/images/lawn-before2.jpeg", alt: "Prepared and levelled ground with the first rolls of ready lawn being laid beside the paver path" },
    { src: "/images/lawn-before3.jpeg", alt: "Front garden mid-installation with turf partially laid and watering in progress" },
  ],
  afterImages: [
    { src: "/images/lawn-after1.jpeg", alt: "Completed lush green instant lawn around the circular paver feature in front of the house" },
    { src: "/images/lawn-after2.jpeg", alt: "Freshly laid lawn around a palm tree and curved paver path with rural views behind" },
    { src: "/images/lawn-after3.jpeg", alt: "New green lawn framing the brick paver pathway and circular feature" },
    { src: "/images/lawn-after4.jpeg", alt: "Established instant lawn beside the paver path with hedges and driveway" },
    { src: "/images/lawn-after5.jpeg", alt: "Finished green lawn beside the brick path with distant mountain views" },
  ],
};

const newLawnProject: FeaturedProjectData = {
  title: "New Lawn Installation",
  location: "Hawkes Bay, New Zealand",
  description:
    "We transformed this sloping front section by building a timber retaining wall, importing quality topsoil, and precision levelling the area ready for a new lawn. A tidy finish that will establish into a beautiful, low-maintenance outdoor space.",
  tags: ["New Lawn", "Retaining Wall", "Topsoil", "Levelling", "Residential"],
  beforeImages: [],
  afterImages: [
    { src: "/images/newlawn1.jpeg", alt: "Levelled topsoil section bordered by a new timber retaining wall with a Yanmar excavator on site" },
    { src: "/images/newlawn6.jpeg", alt: "Freshly levelled topsoil bed framed by timber retaining wall beside a modern home" },
    { src: "/images/newlawn2.jpeg", alt: "Prepared front section with levelled topsoil, timber retaining wall and excavator by the street" },
    { src: "/images/newlawn4.jpeg", alt: "Levelled topsoil area enclosed by a new timber retaining wall ready for lawn" },
    { src: "/images/newlawn5.jpeg", alt: "Flat, precision-levelled topsoil section near the street ready for turf" },
  ],
};

const images = [
  { src: "/images/driveway-prep2.jpeg", alt: "Compacted basecourse driveway in front of a modern home with a JCB roller by the garage" },
  { src: "/images/driveway-prep3.jpeg", alt: "Yanmar mini excavator beside a new timber-edged garden and freshly compacted driveway base" },
  { src: "/images/driveway-prep1.jpeg", alt: "Long narrow driveway finished in grey chip between two fences with a digger at the far end" },
  { src: "/images/excavation1.jpeg", alt: "CAT and Yanmar excavators carrying out large-scale excavation in front of a white villa on Napier Hill" },
  { src: "/images/excavation3.jpeg", alt: "Wide view of the villa on temporary timber piles beside a deep excavated site with survey equipment" },
  { src: "/images/excavation7.jpeg", alt: "Excavated swimming pool pit with a Yanmar excavator working below and a CAT excavator above" },
  { src: "/images/excavation2.jpeg", alt: "CAT 311F excavator carrying out demolition and loading debris into a tip truck beside the house" },
  { src: "/images/excavation5.jpeg", alt: "Two excavators shaping the excavation with the villa supported on timber piles behind" },
  { src: "/images/excavation4.jpeg", alt: "Excavators forming footings with string lines set out across the prepared site" },
  { src: "/images/excavation6.jpeg", alt: "Excavation in progress with silt fencing installed and machines working near the house" },
  { src: "/images/excavation8.jpeg", alt: "Close excavation alongside the villa foundations with a Yanmar excavator and hand tools" },
  { src: "/images/newlawn1.jpeg", alt: "Levelled topsoil section bordered by a new timber retaining wall with a Yanmar excavator on site" },
  { src: "/images/newlawn6.jpeg", alt: "Freshly levelled topsoil bed framed by timber retaining wall beside a modern home" },
  { src: "/images/newlawn2.jpeg", alt: "Prepared front section with levelled topsoil, timber retaining wall and excavator by the street" },
  { src: "/images/newlawn4.jpeg", alt: "Levelled topsoil area enclosed by a new timber retaining wall ready for lawn" },
  { src: "/images/newlawn5.jpeg", alt: "Flat, precision-levelled topsoil section near the street ready for turf" },
  { src: "/images/lawn-after1.jpeg", alt: "Completed lush green instant lawn around the circular paver feature in front of the house" },
  { src: "/images/lawn-after2.jpeg", alt: "Freshly laid lawn around a palm tree and curved paver path with rural views behind" },
  { src: "/images/lawn-after3.jpeg", alt: "New green lawn framing the brick paver pathway and circular feature" },
  { src: "/images/lawn-after4.jpeg", alt: "Established instant lawn beside the paver path with hedges and driveway" },
  { src: "/images/lawn-after5.jpeg", alt: "Finished green lawn beside the brick path with distant mountain views" },
  { src: "/images/lawn-before1.jpeg", alt: "Excavator clearing the old garden with bare soil beds around brick paver paths before turf was laid" },
  { src: "/images/lawn-before2.jpeg", alt: "Prepared and levelled ground with the first rolls of ready lawn being laid beside the paver path" },
  { src: "/images/lawn-before3.jpeg", alt: "Front garden mid-installation with turf partially laid and watering in progress" },
  { src: "/images/driveway1.jpeg", alt: "Freshly graded curving gravel driveway through tilled earth with rolling green hills behind" },
  { src: "/images/driveway8.jpeg", alt: "Wide curving gravel driveway leading toward farm buildings with excavator and truck" },
  { src: "/images/driveway4.jpeg", alt: "Concrete pad meeting a graded gravel driveway curving through a green farm paddock" },
  { src: "/images/driveway6.jpeg", alt: "Elevated view of concrete pad and curved gravel driveway looping around fresh topsoil" },
  { src: "/images/driveway5.jpeg", alt: "Freshly poured concrete slab with excavator and sand piles on rural property" },
  { src: "/images/driveway7.jpeg", alt: "View through a black farm gate to a curved gravel driveway with parked truck and excavator" },
  { src: "/images/driveway3.jpeg", alt: "Concrete slab edge overlooking a large excavated earthworks site with tyre tracks" },
  { src: "/images/driveway2.jpeg", alt: "Graded dirt access ramp leading up to a concrete culvert and farm gate" },
  { src: "/images/1-pdw.jpeg", alt: "Long service trench dug along driveway with excavator bucket visible" },
  { src: "/images/2-pdw.jpeg", alt: "Yanmar excavator with Precision Digger Worx branding at levelled foundation site" },
  { src: "/images/3-pdw.jpeg", alt: "Levelled and prepared foundation pad ready for concrete" },
  { src: "/images/1000009355.jpg", alt: "Completed site preparation and grading at rural property" },
  { src: "/images/1000009771.jpg", alt: "Gravel patio installation for cabin outdoor area" },
  { src: "/images/1000009768.jpg", alt: "Site preparation and ground works for cabin installation" },
  { src: "/images/1000007779.jpg", alt: "Yanmar excavator auger drilling post holes at new build" },
  { src: "/images/1000009341.jpg", alt: "Large scale residential earthworks and site levelling" },
  { src: "/images/1000003124.jpg", alt: "Foundation excavation with survey markers" },
  { src: "/images/1000009786.jpg", alt: "Completed gravel patio with outdoor entertaining area" },
  { src: "/images/1000004661.jpg", alt: "Residential site preparation and grading" },
  { src: "/images/5332a973-c8de-4042-b416-1c1fe5c11c72-1.jpg", alt: "Landscaping and grading project" },
  { src: "/images/19328041-04e2-427c-82c8-274cf2c11fdc-2.jpg", alt: "Residential backyard works" },
  { src: "/images/b8eb9784-d8fa-4293-8a14-f07d01c02038-2.jpg", alt: "Earthworks and site clearing" },
  { src: "/images/d6534a1b-132f-453e-a00b-8bc0b64b40d5-2.jpg", alt: "Foundation excavation and preparation" },
  { src: "/images/e89629f1-6ad7-4bbf-abbc-c6d5b20ff732-2.jpg", alt: "Completed excavation project" },
  { src: "/images/image_6483441-2_1.jpg", alt: "Gravel driveway and access track work" },
  { src: "/images/image_6483441.jpg", alt: "Residential site preparation" },
  { src: "/images/image_6483441_1.jpg", alt: "Landscaping and outdoor earthworks" },
  { src: "/images/3E27688F_IMG_5148-copy-scaled.webp", alt: "Excavator working on site" },
  { src: "/images/C5BEFDA4_IMG_5304-copy-scaled.webp", alt: "Residential earthworks and grading" },
  { src: "/images/3440A964_IMG_5158-copy-scaled.webp", alt: "Trenching and service installation" },
  { src: "/images/1CE0716F_IMG_5195-copy-scaled.webp", alt: "Concrete preparation and sub-base work" },
  { src: "/images/C18390A1_IMG_5306-copy-scaled.webp", alt: "Site works and earthmoving" },
  { src: "/images/03C973C0_IMG_5154-copy-scaled.webp", alt: "Excavation and groundworks in progress" },
  { src: "/images/IMG20240924151517-scaled.jpg", alt: "CAT mini excavator on large earthworks site" },
  { src: "/images/IMG20250411101602-scaled.jpg", alt: "Yanmar excavator loading dumper truck on access track" },
  { src: "/images/IMG20250304100030-scaled.jpg", alt: "CAT excavator with auger drilling fence post holes" },
  { src: "/images/IMG20250207130657-scaled.jpg", alt: "Freshly poured concrete driveway with traffic cones" },
  { src: "/images/1000009455-scaled.jpg", alt: "Site preparation and grading" },
  { src: "/images/1000009353-1-scaled.jpg", alt: "Excavation and earthworks site" },
];

export default function GalleryPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const close = useCallback(() => setLightboxIndex(null), []);
  const prev = useCallback(() =>
    setLightboxIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length)), []);
  const next = useCallback(() =>
    setLightboxIndex((i) => (i === null ? null : (i + 1) % images.length)), []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, close, prev, next]);

  return (
    <>
      {/* Hero */}
      <div className="bg-stone-900 py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <p className="text-amber-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Our Work
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Work Gallery
          </h1>
          <p className="text-stone-400 text-lg max-w-2xl">
            Real jobs completed across Napier, Hastings, and the wider Hawke's Bay region.
          </p>
        </div>
      </div>

      {/* Featured Projects */}
      <FeaturedProject project={foundationProject} />
      <FeaturedProject project={excavationProject} />
      <FeaturedProject />
      <FeaturedProject project={instantLawnProject} />
      <FeaturedProject project={newLawnProject} />

      {/* Grid */}
      <section className="bg-stone-950 pt-14 pb-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setLightboxIndex(i)}
                className="relative block w-full overflow-hidden rounded-xl group cursor-zoom-in aspect-square"
                aria-label={`View larger: ${img.alt}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/40 transition-colors duration-300 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-lg"
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                  </svg>
                </div>
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-14">
            <p className="text-stone-400 mb-5 text-lg">Ready to get started?</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:0226491618"
                className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-8 py-4 rounded-lg text-lg transition-colors"
              >
                Call 022 649 1618
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center border-2 border-stone-600 hover:border-amber-400 hover:text-amber-400 text-stone-300 font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
              >
                Get a Free Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/92 flex items-center justify-center"
          onClick={close}
        >
          <div
            className="relative w-full h-full max-w-5xl max-h-[90vh] mx-4 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[lightboxIndex].src}
              alt={images[lightboxIndex].alt}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>

          <button onClick={close}
            className="absolute top-4 right-4 text-white bg-black/50 hover:bg-black/80 rounded-full p-2 transition-colors"
            aria-label="Close">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <button onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-black/50 hover:bg-black/80 rounded-full p-3 transition-colors"
            aria-label="Previous">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-black/50 hover:bg-black/80 rounded-full p-3 transition-colors"
            aria-label="Next">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 text-sm">
            {lightboxIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  );
}
