import { notFound } from "next/navigation";
import { NATIONALITIES, nationalitySlug } from "@/lib/nationalities";
import { renderShareImage, shareContentType, shareSize } from "@/lib/share-image";

export const alt = "Becas por nacionalidad en Caminando.lat";
export const size = shareSize;
export const contentType = shareContentType;
export const dynamicParams = false;

export function generateStaticParams() {
  return NATIONALITIES.map((n) => ({ pais: nationalitySlug(n.name) }));
}

export default async function Image({ params }: { params: Promise<{ pais: string }> }) {
  const { pais } = await params;
  const nationality = NATIONALITIES.find((n) => nationalitySlug(n.name) === pais);
  if (!nationality) notFound();
  return renderShareImage({
    title: `Becas para ${nationality.plural}`,
    dek: "Con requisitos, fechas límite y fuente oficial",
  });
}
