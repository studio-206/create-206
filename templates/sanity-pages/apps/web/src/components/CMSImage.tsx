import { Image, type ImageProps } from "next-sanity/image";
import { tv } from "tailwind-variants";

import { ImageAsset, Image as ImageType } from "@sanity/types";

export type SanityImage = ImageType & { asset: ImageAsset; alt?: string; _key: string };

type ImageComponentProps = {
  src: SanityImage;
  alt?: string;
  className?: string;
  fit?: "contain" | "cover";
  layout?: "fill" | "contain";
  onClick?: () => void;
  sizes?: string;
} & Omit<ImageProps, "src" | "alt">;

const wrapper = tv({
  base: "block relative overflow-hidden",
});

const CMSImage = ({
  src,
  onClick,
  alt,
  priority = false,
  className,
  layout = "fill",
  fit = "cover",
  sizes = "100vw",
}: ImageComponentProps) => {
  const hashUrl = src.asset.metadata?.blurHash
    ? `/api/blurhash?blurhashUrl=${encodeURIComponent(src.asset.metadata.blurHash)}`
    : "";

  return (
    <div className={wrapper({ class: className })}>
      <Image
        onClick={onClick}
        src={src}
        projectId={process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}
        dataset={process.env.NEXT_PUBLIC_SANITY_DATASET}
        priority={priority}
        alt={alt ?? src.alt ?? ""}
        placeholder={hashUrl ? "blur" : "empty"}
        blurDataURL={hashUrl || undefined}
        sizes={sizes}
        fill={layout === "fill"}
        style={{ objectFit: fit === "cover" ? "cover" : "contain" }}
      />
    </div>
  );
};

export default CMSImage;
