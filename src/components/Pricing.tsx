import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { addons, brand, pricing, pricingNotes } from "@/lib/content";

export default function Pricing() {
  return (
    <section id="pricing" aria-label="Pricing" className="bg-pearl py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeader
          eyebrow="Investment in you"
          title={
            <>
              Our <em>pricing</em>
            </>
          }
          sub="Sets starting from PKR 900. Final price depends on your custom design, length, and embellishments."
        />

        <div className="grid gap-6 md:grid-cols-3 md:items-stretch">
          {pricing.map((tier, i) => (
            <Reveal key={tier.tier} delay={i * 0.12}>
              <article
                className={`flex h-full flex-col rounded-[2rem] p-9 transition-transform duration-500 hover:-translate-y-2 ${
                  tier.featured
                    ? "glass-deep relative border-rosegold/40 md:-my-4 md:py-12"
                    : "glass"
                }`}
              >
                {tier.featured && (
                  <p className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-rosegold px-4 py-1 text-[0.55rem] uppercase tracking-[0.25em] text-pearl">
                    Most loved
                  </p>
                )}
                <p className="eyebrow">{tier.tier}</p>
                <p className="mt-4 font-[family-name:var(--font-display)] text-4xl text-ink">
                  {tier.price}
                  <span className="ml-2 block text-sm italic text-taupe">{tier.note}</span>
                </p>
                <ul className="mt-7 flex-1 space-y-3">
                  {tier.features.map((f) => (
                    <li key={f} className="flex gap-3 text-sm text-charcoal/80">
                      <span aria-hidden="true" className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-rosegold" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={brand.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-9 justify-center ${tier.featured ? "btn-luxe" : "btn-ghost"}`}
                >
                  Order {tier.tier}
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        {/* add-ons */}
        <Reveal className="mt-16">
          <h3 className="mb-6 text-center font-[family-name:var(--font-display)] text-2xl text-ink">
            Optional add-ons
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {addons.map((a) => (
              <div key={a.name} className="glass rounded-2xl px-6 py-5 text-center">
                <p className="font-[family-name:var(--font-display)] text-lg text-ink">{a.name}</p>
                <p className="mt-1 text-xs text-taupe">{a.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* pricing note */}
        <Reveal className="glass-deep mx-auto mt-16 max-w-3xl rounded-[2rem] p-9 md:p-12">
          <h3 className="font-[family-name:var(--font-display)] text-2xl text-ink">{pricingNotes.title}</h3>
          <p className="mt-3 text-sm text-taupe">{pricingNotes.intro}</p>
          <ul className="mt-5 space-y-2.5">
            {pricingNotes.points.map((p) => (
              <li key={p.label} className="text-sm text-charcoal/80">
                <strong className="font-medium text-ink">{p.label}</strong> — {p.text}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-relaxed text-taupe">{pricingNotes.outro}</p>
          <a
            href={brand.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-luxe mt-7"
          >
            Get a custom quote
          </a>
        </Reveal>
      </div>
    </section>
  );
}
