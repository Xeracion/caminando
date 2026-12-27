import { notFound } from "next/navigation";
import { getGuide, getGuides } from "@/lib/data/guides";
import { renderShareImage, shareContentType, shareSize } from "@/lib/share-image";

export const alt = "Guía de Caminando.lat";
export const size = shareSize;
export const contentType = shareContentType;
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getGuides()).map((g) => ({ slug: g.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const guide = await getGuide((await params).slug);
  if (!guide) notFound();
  return renderShareImage({ eyebrow: "Guía", title: guide.title, dek: guide.dek });
}
