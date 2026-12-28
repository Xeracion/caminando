import type { Metadata } from "next";
import Link from "next/link";
import { EditorialPhoto } from "@/components/editorial-photo";
import { InstagramIcon } from "@/components/instagram-icon";
import { getSiteSettings } from "@/lib/data/site-settings";
import { PAM_GUERRERO_WEBSITE, PAM_GUERRERO_INSTAGRAM } from "@/lib/pam-guerrero";
import { getAccessibleExternalLinkProps } from "@/lib/a11y";

export const metadata: Metadata = {
  title: "Sobre Pam Guerrero",
  description: "Soy Pam Guerrero, doctora en Turismo. Gané cinco becas y fundé Caminando.lat. Esta es mi trayectoria y así verifico cada convocatoria.",
  alternates: { canonical: "/sobre-pam" },
};

/** Her own account (2026-12-27), completed with her CV and the Universitat de Girona's thesis list. */
const SCHOLARSHIPS = [
  { place: "Ecuador", text: "Pregrado: Ingeniería en Dirección y Administración de Empresas Turísticas y Hoteleras, UNIANDES." },
  { place: "España", text: "Máster en Turismo Cultural, mención en Patrimonio, Universidad de Girona." },
  { place: "China", text: "Formación en gestión de destinos turísticos, con beca del Gobierno de China." },
  { place: "Malta", text: "Estudios de inglés." },
  {
    place: "Unión Europea",
    text: "Creadora de contenido en Mediterranean Youth in Action, programa de la Fundación Anna Lindh financiado por la Unión Europea. Es la más reciente.",
  },
];

const THESIS_URL = "https://www.udg.edu/es/ed/Tesis-doctorals/llista-de-tesis/codi/350130913";

const METHOD = [
  {
    title: "Parto de la fuente",
    text: "Cada ficha enlaza la página de la universidad, el gobierno o la entidad de donde salen los datos.",
  },
  {
    title: "Digo lo que no sé",
    text: "Si una convocatoria no publica una fecha o una nacionalidad, lo indico en la ficha en lugar de suponerlo.",
  },
  {
    title: "Pongo fecha a la revisión",
    text: "La última verificación aparece en la ficha cuando existe, para que sepas si conviene comprobarla de nuevo.",
  },
];

export default async function SobrePamPage() {
  const settings = await getSiteSettings();

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            mainEntity: {
              "@type": "Person",
              name: "Pam Guerrero",
              jobTitle: "Fundadora de Caminando.lat",
              description: "Doctora en Turismo por la Universidad de Girona y ganadora de cinco becas",
              alumniOf: ["Universidad de Girona", "Universidad Regional Autónoma de los Andes (UNIANDES)"],
              knowsAbout: ["Becas internacionales", "Turismo", "Migración"],
              image: settings.founderImageUrl,
              sameAs: [PAM_GUERRERO_WEBSITE, PAM_GUERRERO_INSTAGRAM],
            },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <div className="on-navy bg-navy text-paper">
        <div
          className={`mx-auto grid max-w-page gap-12 px-6 py-14 lg:py-20 ${settings.founderImageUrl ? "lg:grid-cols-[1fr_0.75fr]" : ""}`}
        >
          <div className="lg:self-end">
            {settings.aboutPageEyebrow ? <p className="mb-3 text-paper/80">{settings.aboutPageEyebrow}</p> : null}
            <h1 className="text-[2.6rem] font-medium leading-[1.05] tracking-[-0.015em] sm:text-6xl">
              {settings.aboutPageTitle || "Soy Pam Guerrero. Gané cinco becas y ahora te ayudo con la tuya."}
            </h1>
            <p className="mt-6 text-xl leading-relaxed">
              {settings.aboutPageIntro ||
                "Busqué becas, las gané y estudié con ellas en Ecuador, España, China y Malta. Hoy soy doctora en Turismo por la Universidad de Girona y dirijo Caminando.lat para que encontrar una beca no dependa de conocer a la persona correcta."}
            </p>
            <p className="mt-4 text-lg text-paper/85">
              {settings.aboutPageMission ||
                "Mi misión es simple: que ningún latinoamericano con talento se quede sin intentarlo por no saber que la oportunidad ya existía."}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/becas" className="bg-sun px-7 py-4 font-semibold text-navy-deep hover:bg-sun-deep">
                {settings.aboutPageCtaLabel || "Buscar becas"}
              </Link>
              <a
                href={PAM_GUERRERO_WEBSITE}
                {...getAccessibleExternalLinkProps("Ir a PamGuerrero.com")}
                className="font-semibold text-paper underline underline-offset-4"
              >
                PamGuerrero.com
              </a>
              <a
                href={PAM_GUERRERO_INSTAGRAM}
                {...getAccessibleExternalLinkProps("Instagram de Pam Guerrero")}
                className="p-2 text-paper/85 hover:text-sun"
              >
                <InstagramIcon />
              </a>
            </div>
          </div>
          <EditorialPhoto
            src={settings.founderImageUrl}
            alt={settings.founderImageAlt ?? "Pam Guerrero"}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/5]"
            priority
          />
        </div>
      </div>

      <section>
        <div className="mx-auto grid max-w-page gap-10 px-6 py-20 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="text-4xl font-medium tracking-[-0.01em] sm:text-5xl">Mis cinco becas</h2>
          <ol>
            {SCHOLARSHIPS.map((b) => (
              <li key={b.place} className="grid gap-x-8 gap-y-1 border-t border-line py-6 sm:grid-cols-[12rem_1fr] sm:items-baseline">
                <span className="font-display text-2xl">{b.place}</span>
                <span className="text-lg text-ink-muted">{b.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto grid max-w-page gap-12 px-6 py-20 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <EditorialPhoto
          src="/images/pam-guerrero-youth-in-action.jpg"
          alt="Pam Guerrero habla ante el público en un encuentro de Mediterranean Youth in Action"
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="aspect-[16/9]"
        />
        <div>
          <h2 className="text-4xl font-medium tracking-[-0.01em]">De la universidad a esta web</h2>
          <p className="mt-5 text-lg">
            Me doctoré en 2024 con una{" "}
            <a
              href={THESIS_URL}
              {...getAccessibleExternalLinkProps("Lista de tesis de la Universidad de Girona")}
              className="text-navy-light underline underline-offset-4"
            >
              tesis sobre la gobernanza de los destinos turísticos emergentes
            </a>
            . Antes fui docente en la Universidad Técnica del Norte, la Universidad Politécnica Estatal del Carchi y la
            Universidad Estatal Amazónica, en Ecuador, y ponente en congresos de turismo.
          </p>
          <p className="mt-4 text-lg text-ink-muted">He recorrido más de 30 países y vivo en España.</p>
        </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto grid max-w-page gap-10 px-6 py-20 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="text-4xl font-medium tracking-[-0.01em]">Cómo trabajo cada beca</h2>
          <dl>
            {METHOD.map((m) => (
              <div key={m.title} className="border-t border-line py-6">
                <dt className="font-display text-2xl">{m.title}</dt>
                <dd className="mt-2 text-lg text-ink-muted">{m.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
