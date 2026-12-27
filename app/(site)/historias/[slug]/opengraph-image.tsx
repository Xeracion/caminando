import { notFound } from "next/navigation";
import { getStories, getStory } from "@/lib/data/stories";
import { renderShareImage, shareContentType, shareSize } from "@/lib/share-image";

export const alt = "Historia de Caminando.lat";
export const size = shareSize;
export const contentType = shareContentType;
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getStories()).map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const story = await getStory((await params).slug);
  if (!story) notFound();
  return renderShareImage({ eyebrow: "Historia", title: story.headline, photo: story.imageUrl, photoPosition: story.imagePosition });
}
