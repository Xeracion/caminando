import Link from "next/link";
import { getCountries } from "@/lib/data/countries";
import { getOpportunities } from "@/lib/data/opportunities";
import { getSiteSettings } from "@/lib/data/site-settings";
import { isNewsletterEnabled } from "@/lib/newsletter";
import { PAM_GUERRERO_WEBSITE, CAMINANDO_INSTAGRAM } from "@/lib/pam-guerrero";
import { getAccessibleExternalLinkProps } from "@/lib/a11y";
import { isActiveOrClosing } from "@/lib/lifecycle";
import type { OpportunityCategory } from "@/lib/types";
import { InstagramIcon } from "./instagram-icon";

export async function SiteFooter() {
  const [countries, opportunities, settings] = await Promise.all([getCountries(), getOpportunities(), getSiteSettings()]);
  const current = opportunities.filter((o) => isActiveOrClosing(o));
  const has = (category: OpportunityCategory) => current.some((o) => o.category === category);
  const calls = (slug: string) => current.filter((o) => o.countrySlug === slug).length;
  const topCountries = countries
    .filter((c) => c.slug !== "varios-paises")
    .sort((a, b) => calls(b.slug) - calls(a.slug))
    .slice(0, 5);

  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto max-w-page px-6 py-16">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          <div>
            <h3 className="font-body text-sm font-semibold">
              Oportunidades
            </h3>
            <ul className="mt-3 text-sm [&_a]:inline-block [&_a]:py-1.5">
              <li>
                <Link href="/oportunidades" className="hover:text-navy-light">
                  Directorio completo
                </Link>
              </li>
              <li>
                <Link href="/becas" className="hover:text-navy-light">
                  Becas
                </Link>
              </li>
              {has("trabajo") ? (
                <li>
                  <Link href="/trabajo" className="hover:text-navy-light">
                    Trabajo
                  </Link>
                </li>
              ) : null}
              {has("migracion") ? (
                <li>
                  <Link href="/migracion" className="hover:text-navy-light">
                    Migración
                  </Link>
                </li>
              ) : null}
            </ul>
          </div>

          <div>
            <h3 className="font-body text-sm font-semibold">Países</h3>
            <ul className="mt-3 text-sm [&_a]:inline-block [&_a]:py-1.5">
              {topCountries.map((c) => (
                <li key={c.slug}>
                  <Link href={`/paises/${c.slug}`} className="hover:text-navy-light">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-body text-sm font-semibold">Aprende</h3>
            <ul className="mt-3 text-sm [&_a]:inline-block [&_a]:py-1.5">
              <li>
                <Link href="/guias" className="hover:text-navy-light">
                  Guías
                </Link>
              </li>
              <li>
                <Link href="/recursos" className="hover:text-navy-light">
                  Recursos y plantillas
                </Link>
              </li>
              <li>
                <Link href="/historias" className="hover:text-navy-light">
                  Historias
                </Link>
              </li>
              {isNewsletterEnabled ? (
                <li>
                  <Link href="/#newsletter" className="hover:text-navy-light">
                    Newsletter
                  </Link>
                </li>
              ) : null}
            </ul>
          </div>

          <div>
            <h3 className="font-body text-sm font-semibold">Compañía</h3>
            <ul className="mt-3 text-sm [&_a]:inline-block [&_a]:py-1.5">
              <li>
                <Link href="/sobre-pam" className="hover:text-navy-light">
                  Sobre nosotros
                </Link>
              </li>
              <li>
                <Link href="/prensa" className="hover:text-navy-light">
                  Prensa
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="hover:text-navy-light">
                  Contacto
                </Link>
              </li>
              <li>
                <Link href="/privacidad" className="hover:text-navy-light">
                  Privacidad
                </Link>
              </li>
              <li>
                <Link href="/aviso-legal" className="hover:text-navy-light">
                  Aviso legal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-8 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <a href={PAM_GUERRERO_WEBSITE} {...getAccessibleExternalLinkProps("Ir a PamGuerrero.com")} className="hover:text-navy-light">
              {settings.footerTagline || "Un proyecto de Pam Guerrero"}
            </a>
            <a
              href={CAMINANDO_INSTAGRAM}
              {...getAccessibleExternalLinkProps("Instagram de Caminando.lat")}
              className="text-ink-muted transition-colors hover:text-navy-light"
            >
              <InstagramIcon />
            </a>
          </div>
          <p>© {new Date().getFullYear()} Caminando.lat — Las oportunidades existen. Te ayudamos a encontrarlas.</p>
        </div>
      </div>
    </footer>
  );
}
