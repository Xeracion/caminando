"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = { href: string; label: string };

/** Hamburger menu shown below the `lg` breakpoint — the header's own nav/CTA are hidden there. */
export function MobileNav({ navItems, ctaLabel }: { navItems: NavItem[]; ctaLabel: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        className="flex -mr-2.5 h-11 w-11 items-center justify-center text-ink"
      >
        {open ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        )}
      </button>

      {open ? (
        <div
          id="mobile-nav-panel"
          className="absolute inset-x-0 top-full border-b border-line bg-paper px-6 pb-8 pt-2"
        >
          <nav className="flex flex-col">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-line py-3.5 font-display text-2xl text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/becas"
            className="mt-6 flex items-center justify-center bg-sun px-4 py-4 font-semibold text-navy-deep transition-colors hover:bg-sun-deep"
          >
            {ctaLabel}
          </Link>
        </div>
      ) : null}
    </div>
  );
}
