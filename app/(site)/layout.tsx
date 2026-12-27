import type { Metadata } from "next";
import { Hanken_Grotesk, Newsreader } from "next/font/google";
import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ScrollReveal } from "@/components/scroll-reveal";
import "../globals.css";

const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-newsreader" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" });

const SITE_URL = "https://caminando.lat";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Caminando.lat — Becas internacionales para latinoamericanos",
    template: "%s | Caminando.lat",
  },
  description:
    "Encuentra becas internacionales según tu nacionalidad, destino y nivel de estudios, con requisitos, fechas límite y enlaces oficiales.",
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "Caminando.lat",
    url: SITE_URL,
  },
};

// Flags .reveal-js (see globals.css) so [data-reveal] elements only start
// hidden when JS actually runs — skipped entirely for prefers-reduced-motion,
// so those visitors never see the animation at all.
const THEME_INIT_SCRIPT = `
(function () {
  try {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.classList.add("reveal-js");
    }
  } catch (e) {}
})();
`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled: isDraft } = await draftMode();

  return (
    // suppressHydrationWarning: the inline script below adds "reveal-js"
    // before hydration based on client-only state (matchMedia), so the
    // server-rendered class attribute intentionally differs from the
    // client's first paint.
    <html lang="es" className={`${newsreader.variable} ${hanken.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Caminando.lat",
              url: SITE_URL,
              description: "Plataforma editorial de oportunidades internacionales para latinoamericanos.",
              founder: { "@type": "Person", name: "Pam Guerrero" },
            }),
          }}
        />
      </head>
      <body className="font-body antialiased">
        <SiteHeader />
        {children}
        <SiteFooter />
        <ScrollReveal />
        {isDraft ? <VisualEditing /> : null}
      </body>
    </html>
  );
}
