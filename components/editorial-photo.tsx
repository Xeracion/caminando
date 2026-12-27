import Image from "next/image";
import { draftMode } from "next/headers";
import { PhotoPlaceholder } from "./photo-placeholder";

type Props = {
  src?: string;
  alt: string;
  className?: string;
  tone?: "deep" | "warm";
  fill?: boolean;
  rounded?: boolean;
  sizes?: string;
  /** data-sanity attribute for Visual Editing — clicking the photo in /studio's preview jumps to this field. */
  dataAttribute?: string;
  /** Set true only for the single LCP image on a page (e.g. the Home hero photo) — skips lazy-loading. */
  priority?: boolean;
};

/**
 * Renders the editorial photo once one exists in the CMS. Without one,
 * visitors see nothing (layouts close the gap) and only the /studio preview
 * shows <PhotoPlaceholder>, so clicking it still jumps to the right field.
 */
export async function EditorialPhoto({
  src,
  alt,
  className = "",
  tone = "deep",
  fill = false,
  rounded = true,
  sizes = "100vw",
  dataAttribute,
  priority = false,
}: Props) {
  if (!src) {
    if (!(await draftMode()).isEnabled) return null;
    return (
      <PhotoPlaceholder
        caption={alt}
        className={className}
        tone={tone}
        fill={fill}
        rounded={rounded}
        dataAttribute={dataAttribute}
      />
    );
  }

  return (
    <div
      data-sanity={dataAttribute}
      className={`${fill ? "absolute inset-0" : "relative"} overflow-hidden ${rounded ? "rounded-2xl" : ""} ${className}`}
    >
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}
