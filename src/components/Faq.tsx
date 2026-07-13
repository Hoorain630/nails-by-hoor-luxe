"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { faqs } from "@/lib/content";

export default function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section id="faq" aria-label="Frequently asked questions" className="bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <SectionHeader
          eyebrow="Good to know"
          title={
            <>
              Your <em>questions</em>, answered
            </>
          }
          sub="Everything you might want to know before placing your order."
        />

        <div className="space-y-4">
          {faqs.map((f, i) => {
            const open = openIdx === i;
            return (
              <div key={f.q} className="glass overflow-hidden rounded-3xl">
                <button
                  className="flex w-full items-center justify-between gap-6 px-7 py-5 text-left"
                  aria-expanded={open}
                  aria-controls={`faq-panel-${i}`}
                  id={`faq-button-${i}`}
                  onClick={() => setOpenIdx(open ? null : i)}
                >
                  <span className="font-[family-name:var(--font-display)] text-xl text-ink">{f.q}</span>
                  <span
                    aria-hidden="true"
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-rosegold/40 text-rosegold transition-transform duration-400 ${
                      open ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-button-${i}`}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <p className="px-7 pb-6 text-sm leading-relaxed text-taupe">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
