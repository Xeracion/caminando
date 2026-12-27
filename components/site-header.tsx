import Link from "next/link";
import { MobileNav } from "./mobile-nav";
import { Wordmark } from "./wordmark";
import { getSiteSettings } from "@/lib/data/site-settings";

const NAV = [
  { href: "/becas", label: "Becas" },
  { href: "/guias", label: "Guías" },
  { href: "/recursos", label: "Recursos" },
  { href: "/historias", label: "Historias" },
  { href: "/sobre-pam", label: "Sobre nosotros" },
  { href: "/guardadas", label: "Guardadas" },
];

export async function SiteHeader() {
  const settings = await getSiteSettings();
  const ctaLabel = settings.headerCtaLabel || "Buscar becas";

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <Link href="/">
          <Wordmark className="text-lg" />
        </Link>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap font-body font-medium transition-colors hover:text-navy-light"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/becas"
          className="hidden bg-sun px-5 py-2.5 font-semibold text-navy-deep transition-colors hover:bg-sun-deep lg:inline-block"
        >
          {ctaLabel}
        </Link>

        <MobileNav navItems={NAV} ctaLabel={ctaLabel} />
      </div>
    </header>
  );
}
