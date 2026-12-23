import { asset } from "@/lib/deploy";
import { picture, widthsFor, type PictureName } from "@/lib/photos";

export function photoSrcSet(name: PictureName, ext: "avif" | "webp") {
  return widthsFor(picture(name).width)
    .map((w) => `${asset(`/img/${name}-${w}.${ext}`)} ${w}w`)
    .join(", ");
}

const PHONE = "(max-width: 820px)";

/**
 * A responsive picture. `focus` sets object-position (e.g. "70% 40%") through a
 * custom property so the crop can differ per use without inline layout styles.
 * `phone` swaps in a different composition on narrow screens.
 */
export function Photo({
  name,
  phone,
  sizes,
  phoneSizes = "100vw",
  priority = false,
  decorative = false,
  focus,
  className,
}: {
  name: PictureName;
  phone?: PictureName;
  sizes: string;
  phoneSizes?: string;
  priority?: boolean;
  decorative?: boolean;
  focus?: string;
  className?: string;
}) {
  const p = picture(name);
  return (
    <picture className={className ? `photo ${className}` : "photo"}>
      {phone && <source media={PHONE} type="image/avif" srcSet={photoSrcSet(phone, "avif")} sizes={phoneSizes} />}
      {phone && <source media={PHONE} type="image/webp" srcSet={photoSrcSet(phone, "webp")} sizes={phoneSizes} />}
      <source type="image/avif" srcSet={photoSrcSet(name, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={photoSrcSet(name, "webp")} sizes={sizes} />
      <img
        src={asset(`/img/${name}-960.webp`)}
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
