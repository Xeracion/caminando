import type { Metadata } from "next";
import { GuideList } from "@/components/guides-section";
import { PageHeader } from "@/components/page-header";
import { getGuides } from "@/lib/data/guides";

export const metadata: Metadata = {
  title: "Guías para conseguir una beca internacional",
  description: "Cómo elegir becas, escribir la carta de motivación, reunir documentos y evitar fraudes.",
  alternates: { canonical: "/guias" },
};

export default async function GuiasPage() {
  const guides = await getGuides();
  return (
    <main>
      <PageHeader
        eyebrow="Guías"
        title="Cómo conseguir una beca"
        dek="Encontrarla es la mitad. Estas guías cubren la otra: elegir bien, preparar la solicitud y llegar a tiempo."
      />
      <div className="mx-auto max-w-page px-6 pb-24">
        <GuideList guides={guides} headingLevel="h2" />
      </div>
    </main>
  );
}
