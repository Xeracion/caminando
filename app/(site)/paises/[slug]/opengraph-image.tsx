import { notFound } from "next/navigation";
import { getCountries, getCountry } from "@/lib/data/countries";
import { renderShareImage, shareContentType, shareSize } from "@/lib/share-image";

export const alt = "Becas por país de destino en Caminando.lat";
export const size = shareSize;
export const contentType = shareContentType;
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getCountries()).map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const country = await getCountry((await params).slug);
  if (!country) notFound();
  return renderShareImage({ title: `Oportunidades en ${country.name}`, dek: country.tagline });
}
