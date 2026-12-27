import Image from "next/image";

type Props = {
  src?: string;
  alt: string;
  className?: string;
  sizes?: string;
  /** Set true only for the single LCP image on a page (e.g. the Home hero photo) — skips lazy-loading. */
  priority?: boolean;
};

/** Renders nothing without a photo, so layouts close the gap. */
export function EditorialPhoto({ src, alt, className = "", sizes = "100vw", priority = false }: Props) {
  if (!src) return null;
  return (
    <div className={`relative overflow-hidden rounded-sm ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}
