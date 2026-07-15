"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { brand, featured, valueStrip } from "@/lib/content";

export default function Collections() {
  const reduce = useReducedMotion();

  return (
    <section
      id="collections"
      aria-label="Signature collections"
      className="relative overflow-hidden pb-28 md:pb-36"
      style={{
        background:
          "linear-gradient(180deg, rgba(242, 212, 200, 0.3) 0%, rgba(246, 226, 218, 0.16) 20%, rgba(249, 246, 243, 0) 48%)",
      }}
    >
      {/* liquid edge — continuity with the spill */}
      <svg viewBox="0 0 1440 90" className="w-full" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0 0 H1440 V38 Q1300 86 1080 52 T720 60 T360 44 T0 66 Z"
          fill="#efd3c8"
          opacity="0.18"
        />
      </svg>

      <div className="mx-auto max-w-7xl px-6 pt-10 md:px-10 md:pt-16">
        {/* value strip — glass chips */}
        <Reveal className="glass mx-auto mb-20 grid max-w-5xl grid-cols-2 gap-6 rounded-3xl px-8 py-7 md:grid-cols-4 md:gap-2">
          {valueStrip.map((v) => (
            <div key={v.title} className="text-center md:px-3">
              <h3 className="font-[family-name:var(--font-display)] text-lg text-ink">{v.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-taupe">{v.text}</p>
            </div>
          ))}
        </Reveal>

        <SectionHeader
          eyebrow="Curated with love"
          title={
            <>
              Signature <em>collections</em>
            </>
          }
          sub="Some of our most loved sets — every one handcrafted, every one yours to customize."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {featured.map((set, i) => (
            <motion.article
              key={`${set.name}-${i}`}
              className={`group relative overflow-hidden rounded-[1.75rem] ring-1 ring-white/60 shadow-luxe ${
                i === 0 ? "sm:col-span-2 lg:col-span-4 lg:row-span-2" : "lg:col-span-2"
              }`}
              initial={reduce ? false : { opacity: 0, y: 64, scale: 0.96 }}
              whileInView={reduce ? {} : { opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={`relative w-full ${i === 0 ? "aspect-[16/11] lg:h-full" : "aspect-[4/3]"}`}>
                <Image
                  src={set.image}
                  alt={`${set.name} — ${set.category} press-on nail set`}
                  fill
                  sizes={i === 0 ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 640px) 100vw, 33vw"}
                  className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              {/* label appears only on hover / keyboard focus */}
              <div className="glass absolute inset-x-3 bottom-3 flex translate-y-3 items-center justify-between rounded-xl px-4 py-2.5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <div>
                  <p className="text-[0.52rem] uppercase tracking-[0.26em] text-rosegold">{set.category}</p>
                  <h3 className="font-[family-name:var(--font-display)] text-base text-ink">{set.name}</h3>
                </div>
                <a
                  href={brand.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Order ${set.name} on Instagram`}
                  className="grid h-8 w-8 place-items-center rounded-full bg-ink text-sm text-pearl transition-colors group-hover:bg-rosegold"
                >
                  →
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <a href="#gallery" className="btn-ghost">
            View the full gallery →
          </a>
        </Reveal>
      </div>
    </section>
  );
}
