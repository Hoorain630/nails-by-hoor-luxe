"use client";

import { useState } from "react";
import { brand, nav } from "@/lib/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <p className="bg-ink text-pearl text-center text-[0.62rem] tracking-[0.3em] uppercase py-2 px-4">
        Handcrafted press-on nails · Premium quality · Pakistan-wide delivery
      </p>
      <nav className="glass mx-3 mt-3 rounded-2xl md:mx-8" aria-label="Main">
        <div className="flex items-center justify-between px-5 py-3 md:px-8">
          <a href="#top" className="font-[family-name:var(--font-display)] text-xl tracking-[0.18em] uppercase text-ink">
            Nails <span className="italic text-rosegold normal-case tracking-normal">by</span> Hoor
          </a>

          <ul className="hidden lg:flex items-center gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-[0.68rem] tracking-[0.22em] uppercase text-charcoal/80 hover:text-rosegold transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={brand.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-luxe hidden! md:inline-flex! !py-2.5 !px-5"
            >
              Order Now
            </a>
            <button
              className="lg:hidden flex flex-col gap-1.5 p-2"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className={`block h-px w-6 bg-ink transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
              <span className={`block h-px w-6 bg-ink transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>

        {open && (
          <ul id="mobile-menu" className="lg:hidden px-6 pb-6 pt-2 space-y-4">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block text-sm tracking-[0.18em] uppercase text-charcoal/85"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href={brand.instagram} target="_blank" rel="noopener noreferrer" className="btn-luxe">
                Order Now
              </a>
            </li>
          </ul>
        )}
      </nav>
    </header>
  );
}
