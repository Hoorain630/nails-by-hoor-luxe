"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { categories, nailSets, type Category } from "@/lib/content";

type Filter = "All" | Category;

/* Each collection re-lights the room: soft luxury complements of the sets'
   dominant tones (never copied literally, never dark), fed to the ambient
   atmosphere's accent pools. */
const COLLECTION_ATMOSPHERE: Record<Filter, [string, string]> = {
  All: ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0)"],
  // pearls, lace, cateyes → pearl-white shimmer with champagne
  Bridal: ["rgba(253, 249, 244, 0.36)", "rgba(242, 230, 214, 0.26)"],
  // crystals & sparkle → champagne-gold studio glow
  Glam: ["rgba(244, 226, 200, 0.32)", "rgba(250, 243, 232, 0.26)"],
  // nudes, milky whites → warm ivory calm
  Minimal: ["rgba(247, 241, 232, 0.34)", "rgba(240, 230, 217, 0.24)"],
  // classic tips → soft nude beige with pearl sheen
  French: ["rgba(242, 230, 218, 0.32)", "rgba(250, 244, 237, 0.24)"],
  // blooms & ocean hues → the gentlest rose-quartz reflection
  Themed: ["rgba(243, 221, 219, 0.28)", "rgba(247, 235, 230, 0.22)"],
  // wine reds & festive sets → warm champagne with a mauve whisper
  "Eid Special": ["rgba(236, 216, 216, 0.28)", "rgba(243, 230, 224, 0.22)"],
};

export default function Gallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const reduce = useReducedMotion();

  const visible = filter === "All" ? nailSets : nailSets.filter((s) => s.category === filter);

  // the room slowly re-lights itself around the chosen collection
  useEffect(() => {
    const [d1, d2] = COLLECTION_ATMOSPHERE[filter];
    gsap.to(document.documentElement, {
      "--atmo-d1": d1,
      "--atmo-d2": d2,
      duration: 1.6,
      ease: "sine.inOut",
    });
  }, [filter]);

  const step = useCallback(
    (dir: 1 | -1) => {
      setLightbox((cur) => (cur === null ? cur : (cur + dir + visible.length) % visible.length));
    },
    [visible.length]
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, step]);

  return (
    <section id="gallery" aria-label="Gallery" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeader
          eyebrow="Our portfolio"
          title={
            <>
              The <em>gallery</em>
            </>
          }
          sub="Every set tells a story. Browse our handcrafted creations and find your inspiration."
        />

        {/* filters */}
        <Reveal className="mb-12 flex flex-wrap justify-center gap-2.5">
          {(["All", ...categories] as Filter[]).map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              aria-pressed={filter === c}
              className={`rounded-full px-5 py-2 text-[0.66rem] uppercase tracking-[0.2em] transition-all duration-300 ${
                filter === c
                  ? "bg-ink text-pearl shadow-luxe"
                  : "glass text-charcoal/75 hover:text-rosegold"
              }`}
            >
              {c}
            </button>
          ))}
        </Reveal>

        {/* editorial masonry */}
        <div className="columns-2 gap-5 md:columns-3 xl:columns-4 [column-fill:_balance]">
          <AnimatePresence mode="popLayout">
            {visible.map((set, i) => (
              <motion.figure
                key={set.image + set.name}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="group relative mb-5 break-inside-avoid overflow-hidden rounded-3xl ring-1 ring-white/55 shadow-card"
              >
                <button
                  onClick={() => setLightbox(i)}
                  className="block w-full text-left"
                  aria-label={`View ${set.name} (${set.category}) larger`}
                >
                  <Image
                    src={set.image}
                    alt={`${set.name} — ${set.category} press-on nail set`}
                    width={640}
                    height={i % 3 === 1 ? 860 : 640}
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="w-full object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-[1.07]"
                  />
                  <figcaption className="absolute inset-x-3 bottom-3 translate-y-2 rounded-2xl px-4 py-2.5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 glass">
                    <p className="text-[0.55rem] uppercase tracking-[0.26em] text-rosegold">{set.category}</p>
                    <p className="font-[family-name:var(--font-display)] text-lg text-ink">{set.name}</p>
                  </figcaption>
                </button>
              </motion.figure>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* lightbox */}
      <AnimatePresence>
        {lightbox !== null && visible[lightbox] && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/60 p-4 backdrop-blur-md md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${visible[lightbox].name} — enlarged view`}
          >
            <motion.div
              className="relative max-h-full w-full max-w-3xl overflow-hidden rounded-[2rem] bg-pearl shadow-luxe"
              initial={reduce ? false : { scale: 0.94, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              exit={reduce ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={visible[lightbox].image}
                  alt={`${visible[lightbox].name} — ${visible[lightbox].category} press-on nail set`}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="flex items-center justify-between px-7 py-5">
                <div>
                  <p className="text-[0.6rem] uppercase tracking-[0.28em] text-rosegold">
                    {visible[lightbox].category}
                  </p>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl text-ink">
                    {visible[lightbox].name}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => step(-1)} aria-label="Previous set" className="btn-ghost !px-4 !py-2.5">
                    ←
                  </button>
                  <button onClick={() => step(1)} aria-label="Next set" className="btn-ghost !px-4 !py-2.5">
                    →
                  </button>
                  <button onClick={() => setLightbox(null)} aria-label="Close" className="btn-luxe !px-4 !py-2.5">
                    ✕
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
