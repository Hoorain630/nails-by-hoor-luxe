"use client";

import { useEffect, useState } from "react";
import { brand, nav } from "@/lib/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        className={`transition-all duration-500 ${
          scrolled ? "glass mx-3 mt-3 rounded-2xl md:mx-8" : "bg-transparent"
        }`}
        aria-label="Main"
      >
        <div className="flex items-center justify-between px-5 py-4 md:px-10">
          <a
            href="#top"
            className="font-[family-name:var(--font-display)] text-2xl tracking-[0.18em] uppercase text-ink"
          >
            Nails <span className="italic text-rosegold normal-case tracking-normal">by</span> Hoor
          </a>

          <ul className="hidden lg:flex items-center gap-9">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-[0.78rem] font-semibold tracking-[0.22em] uppercase text-ink hover:text-rosegold transition-colors"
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
              <span className={`block h-[2px] w-6 bg-ink transition-transform ${open ? "translate-y-[4px] rotate-45" : ""}`} />
              <span className={`block h-[2px] w-6 bg-ink transition-transform ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>

        {open && (
          <ul id="mobile-menu" className="glass lg:hidden mx-3 mb-3 rounded-2xl px-6 pb-6 pt-4 space-y-4">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block text-sm font-semibold tracking-[0.18em] uppercase text-ink"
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
