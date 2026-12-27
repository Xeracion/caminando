import { notFound } from "next/navigation";
import { getCountry } from "@/lib/data/countries";
import { getOpportunity } from "@/lib/data/opportunities";
import { renderOpportunityImage, shareContentType, shareSize } from "@/lib/share-image";

export const alt = "Fecha límite, financiación y a quién va dirigida esta convocatoria";
export const size = shareSize;
export const contentType = shareContentType;
export const revalidate = 3600;

/** Drawn the first time each link is shared, so the build doesn't grow with the catalogue. */
export function generateStaticParams() {
  return [];
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const opportunity = await getOpportunity((await params).slug);
  if (!opportunity) notFound();
  return renderOpportunityImage(opportunity, await getCountry(opportunity.countrySlug));
}
