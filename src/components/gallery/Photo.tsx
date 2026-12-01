import type { ImgHTMLAttributes } from "react";
import type { GalleryPhoto } from "@/data/gallery";
import { srcSetWithBasePath, withBasePath } from "@/lib/asset";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "width" | "height"> & {
  photo: GalleryPhoto;
  /** "thumb" — маленькая копия по умолчанию, "full" — самая большая */
  variant?: "thumb" | "full";
};

/** <img> для оптимизированного фото: srcSet + basePath (GitHub Pages). */
export function Photo({ photo, variant = "thumb", loading = "lazy", decoding = "async", ...rest }: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={withBasePath(variant === "full" ? photo.src : photo.thumb)}
      srcSet={srcSetWithBasePath(photo.srcSet)}
      width={photo.width ?? undefined}
      height={photo.height ?? undefined}
      loading={loading}
      decoding={decoding}
      {...rest}
    />
  );
}
