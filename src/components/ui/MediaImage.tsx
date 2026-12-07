import Image, { type ImageProps } from "next/image";
import type { Media } from "@/payload-types";

export interface MediaImageProps extends Omit<
  ImageProps,
  "src" | "alt" | "loader"
> {
  media?: Media | string | null;
  src?: string | null;
  alt?: string | null;
  caption?: string | null;
  credit?: string | null;
  showCaption?: boolean;
  className?: string;
  imageClassName?: string;
}

export function MediaImage({
  media,
  src,
  alt,
  caption,
  credit,
  showCaption = false,
  className = "",
  imageClassName = "",
  width,
  height,
  fill,
  sizes,
  priority,
  loading,
  ...rest
}: MediaImageProps) {
  let resolvedSrc = "/anh_phong_canh.webp";
  let resolvedAlt = "";
  let resolvedCaption = caption;
  let resolvedCredit = credit;

  if (typeof media === "string") {
    resolvedSrc = media;
    resolvedAlt = alt || "";
  } else if (media && typeof media === "object") {
    const publicStaticFiles = new Set(["anh_phong_canh.webp", "logo.webp"]);
    const rawFile = media.filename
      ? media.filename.startsWith("/") || media.filename.startsWith("http")
        ? media.filename
        : publicStaticFiles.has(media.filename)
          ? `/${media.filename}`
          : `/api/media/file/${encodeURIComponent(media.filename)}`
      : null;
    resolvedSrc = media.url || rawFile || "/anh_phong_canh.webp";
    resolvedAlt = alt !== undefined ? alt || "" : media.alt || "";
    resolvedCaption = caption || media.caption || null;
    resolvedCredit = credit || media.credit || null;
  } else if (src) {
    resolvedSrc = src;
    resolvedAlt = alt || "";
  }

  // Prevent Google lh3 external links
  if (resolvedSrc.includes("lh3.googleusercontent.com")) {
    resolvedSrc = "/anh_phong_canh.webp";
  }

  const isStatic =
    typeof resolvedSrc === "string" &&
    (resolvedSrc.startsWith("/") || resolvedSrc.startsWith("./"));
  const isUnoptimized =
    rest.unoptimized !== undefined ? rest.unoptimized : isStatic;

  const imageElement = fill ? (
    <Image
      src={resolvedSrc}
      alt={resolvedAlt}
      fill
      unoptimized={isUnoptimized}
      sizes={
        sizes || "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      }
      priority={priority}
      loading={priority ? "eager" : loading}
      className={`object-cover ${imageClassName}`}
      {...rest}
    />
  ) : (
    <Image
      src={resolvedSrc}
      alt={resolvedAlt}
      width={width || 600}
      height={height || 400}
      unoptimized={isUnoptimized}
      sizes={sizes}
      priority={priority}
      loading={priority ? "eager" : loading}
      className={`h-auto w-full object-cover ${imageClassName}`}
      {...rest}
    />
  );

  if (showCaption && (resolvedCaption || resolvedCredit)) {
    return (
      <figure className={`my-4 flex flex-col ${className}`}>
        <div className="relative overflow-hidden rounded-lg">
          {imageElement}
        </div>
        <figcaption className="mt-2 text-center text-xs text-on-surface-variant font-body-sm">
          {resolvedCaption && <span>{resolvedCaption}</span>}
          {resolvedCredit && (
            <span className="italic text-outline">
              {" "}
              (Nguồn: {resolvedCredit})
            </span>
          )}
        </figcaption>
      </figure>
    );
  }

  if (fill) {
    return (
      <div className={`relative w-full h-full overflow-hidden ${className}`}>
        {imageElement}
      </div>
    );
  }

  return imageElement;
}

export default MediaImage;
