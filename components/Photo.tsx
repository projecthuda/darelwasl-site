import { asset } from "@/lib/deploy";
import { PHOTO_WIDTHS, photos, type PhotoName } from "@/lib/photos";

export function photoSrcSet(name: PhotoName, ext: "avif" | "webp") {
  const p = photos[name];
  return PHOTO_WIDTHS.filter((w) => w <= p.width)
    .map((w) => `${asset(`/img/${name}-${w}.${ext}`)} ${w}w`)
    .join(", ");
}

/**
 * A responsive photo. `focus` sets object-position (e.g. "70% 40%") through a
 * custom property so the crop can differ per use without inline layout styles.
 */
export function Photo({
  name,
  sizes,
  priority = false,
  decorative = false,
  focus,
  className,
}: {
  name: PhotoName;
  sizes: string;
  priority?: boolean;
  decorative?: boolean;
  focus?: string;
  className?: string;
}) {
  const p = photos[name];
  return (
    <picture className={className ? `photo ${className}` : "photo"}>
      <source type="image/avif" srcSet={photoSrcSet(name, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={photoSrcSet(name, "webp")} sizes={sizes} />
      <img
        src={asset(`/img/${name}-1280.webp`)}
        alt={decorative ? "" : p.alt}
        width={p.width}
        height={p.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding={priority ? "sync" : "async"}
        style={focus ? ({ "--focus": focus } as React.CSSProperties) : undefined}
      />
    </picture>
  );
}
