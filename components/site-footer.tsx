import Link from "next/link";
import { getCountries } from "@/lib/data/countries";
import { getSiteSettings } from "@/lib/data/site-settings";
import { isNewsletterEnabled } from "@/lib/newsletter";
import { PAM_GUERRERO_WEBSITE, PAM_GUERRERO_INSTAGRAM } from "@/lib/pam-guerrero";
import { getAccessibleExternalLinkProps } from "@/lib/a11y";
import { InstagramIcon } from "./instagram-icon";

export async function SiteFooter() {
  const [countries, settings] = await Promise.all([getCountries(), getSiteSettings()]);

  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          <div>
            <h3 className="font-body text-sm font-semibold">
              Oportunidades
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/oportunidades" className="hover:text-wine">
                  Directorio completo
                </Link>
              </li>
              <li>
                <Link href="/becas" className="hover:text-wine">
                  Becas
                </Link>
              </li>
              <li>
                <Link href="/trabajo" className="hover:text-wine">
                  Trabajo
                </Link>
              </li>
              <li>
                <Link href="/migracion" className="hover:text-wine">
                  Migración
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-body text-sm font-semibold">Países</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {countries.slice(0, 5).map((c) => (
                <li key={c.slug}>
                  <Link href={`/paises/${c.slug}`} className="hover:text-wine">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-body text-sm font-semibold">Aprende</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/guias" className="hover:text-wine">
                  Guías
                </Link>
              </li>
              <li>
                <Link href="/recursos" className="hover:text-wine">
                  Recursos y plantillas
                </Link>
              </li>
              <li>
                <Link href="/historias" className="hover:text-wine">
                  Historias
                </Link>
              </li>
              {isNewsletterEnabled ? (
                <li>
                  <Link href="/#newsletter" className="hover:text-wine">
                    Newsletter
                  </Link>
                </li>
              ) : null}
            </ul>
          </div>

          <div>
            <h3 className="font-body text-sm font-semibold">Compañía</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/sobre-pam" className="hover:text-wine">
                  Sobre nosotros
                </Link>
              </li>
              <li>
                <Link href="/prensa" className="hover:text-wine">
                  Prensa
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="hover:text-wine">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-8 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <a href={PAM_GUERRERO_WEBSITE} {...getAccessibleExternalLinkProps("Ir a PamGuerrero.com")} className="hover:text-wine">
              {settings.footerTagline || "Un proyecto de Pam Guerrero"}
            </a>
            <a
              href={PAM_GUERRERO_INSTAGRAM}
              {...getAccessibleExternalLinkProps("Instagram de Pam Guerrero")}
              className="text-ink-muted transition-colors hover:text-wine"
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
