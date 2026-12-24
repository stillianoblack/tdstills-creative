import type { ImgHTMLAttributes } from "react";
import { responsiveImgProps } from "@/data/caiden-responsive";

const DEFAULT_SIZES = "(max-width: 800px) 92vw, min(1216px, 92vw)";

type ResponsiveImgProps = ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  alt: string;
};

export function ResponsiveImg({
  src,
  sizes = DEFAULT_SIZES,
  ...props
}: ResponsiveImgProps) {
  const media = responsiveImgProps(src, sizes);
  return <img {...props} {...media} />;
}
