type Props = {
  caption: string;
  /** Layout-only utilities (aspect ratio, etc.) — never position or radius, see `fill`/`rounded`. */
  className?: string;
  tone?: "deep" | "warm";
  /** True for full-bleed backgrounds (e.g. the hero); false sizes itself via `className`. */
  fill?: boolean;
  rounded?: boolean;
  dataAttribute?: string;
};

/**
 * Marks where a photo is missing, in the /studio preview only.
 *
 * Position and radius are dedicated props, not className, because two
 * Tailwind utilities for the same CSS property (e.g. `relative` +
 * `absolute`) don't resolve by DOM order — the one that comes later in the
 * generated stylesheet wins regardless of which is listed last here.
 */
export function PhotoPlaceholder({
  caption,
  className = "",
  tone = "deep",
  fill = false,
  rounded = true,
  dataAttribute,
}: Props) {
  const gradient =
    tone === "deep"
      ? "from-wine-deep via-wine to-wine"
      : "from-wine via-wine to-wine";

  return (
    <div
      data-sanity={dataAttribute}
      className={`${fill ? "absolute inset-0" : "relative"} overflow-hidden ${rounded ? "rounded-sm" : ""} bg-gradient-to-br ${gradient} ${className}`}
      role="img"
      aria-label={caption}
    >
      <span className="absolute bottom-3 left-4 font-body text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-paper/60">
        {caption}
      </span>
    </div>
  );
}
