"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = { href: string; label: string };

/** Menu shown below the `lg` breakpoint, where the header's own nav is hidden. */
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
        className="-mr-2 flex h-11 items-center px-2 font-semibold text-ink"
      >
        {open ? "Cerrar" : "Menú"}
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
