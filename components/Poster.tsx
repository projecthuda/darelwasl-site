import Link from "next/link";
import { photos, type PhotoName } from "@/lib/photos";
import { Photo } from "./Photo";

/**
 * A photo hung like a platform poster: flat, square-cornered, with the place
 * and the photographer on a caption line beneath it. No text ever sits on the photo.
 */
export function Poster({
  name,
  focus,
  priority = false,
  wide = true,
}: {
  name: PhotoName;
  focus?: string;
  priority?: boolean;
  wide?: boolean;
}) {
  const p = photos[name];
  return (
    <figure className={wide ? "poster poster--wide" : "poster"}>
      <Photo
        name={name}
        sizes="(min-width: 1376px) 1280px, calc(100vw - 2 * clamp(20px, 4vw, 48px))"
        priority={priority}
        focus={focus}
        className="poster__img"
      />
      <figcaption>
        <span>{p.place}</span>
        <Link href="/about#photo-credits">
          Photo: {p.credit.author}, {p.credit.licence}
        </Link>
      </figcaption>
    </figure>
  );
}
