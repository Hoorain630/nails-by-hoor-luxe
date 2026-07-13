import { brand, nav } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-ivory">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-20 md:px-10">
        {/* newsletter band */}
        <div className="glass-deep mb-16 flex flex-col items-center gap-6 rounded-[2rem] px-8 py-10 text-center md:flex-row md:justify-between md:px-14 md:text-left">
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-3xl text-ink">
              New collections, first
            </h3>
            <p className="mt-2 text-sm text-taupe">
              We share every new drop and restock on Instagram before anywhere else.
            </p>
          </div>
          <a
            href={brand.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-luxe shrink-0"
          >
            Follow {brand.instagramHandle}
          </a>
        </div>

        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="font-[family-name:var(--font-display)] text-2xl tracking-[0.14em] uppercase text-ink">
              Nails <span className="italic normal-case tracking-normal text-rosegold">by</span> Hoor
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-taupe">
              Custom press-on nails handcrafted with love in Peshawar.
            </p>
            <a
              href={brand.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block text-sm text-ink underline decoration-blush-deep underline-offset-4 hover:text-rosegold"
            >
              {brand.instagramHandle}
            </a>
          </div>

          <nav aria-label="Footer" className="md:justify-self-center">
            <h4 className="eyebrow mb-5">Explore</h4>
            <ul className="space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm text-charcoal/80 hover:text-rosegold">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:justify-self-end">
            <h4 className="eyebrow mb-5">Studio</h4>
            <ul className="space-y-3 text-sm text-charcoal/80">
              <li>{brand.location}</li>
              <li>Replies {brand.responseTime.toLowerCase()}</li>
              <li>Pakistan-wide delivery</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-champagne pt-7 text-center">
          <p className="text-xs tracking-[0.18em] text-taupe">
            © 2026 Nails by Hoor · Made with love in Peshawar
          </p>
        </div>
      </div>
    </footer>
  );
}
