"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

type ResponsiveImageProps = Omit<ImageProps, "alt" | "className" | "fill" | "onError" | "sizes"> & {
  alt: string;
  frameClassName?: string;
  imageClassName?: string;
  sizes?: string;
};

export function ResponsiveImage({ alt, frameClassName = "", imageClassName = "", sizes = "(max-width: 768px) 100vw, 80vw", ...imageProps }: ResponsiveImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative isolate overflow-hidden bg-forest ${frameClassName}`}>
      {failed ? (
        <div className="absolute inset-0 grid place-items-center px-6 text-center text-xs uppercase tracking-[0.14em] text-ivory/60" role="img" aria-label={alt}>
          Image temporarily unavailable
        </div>
      ) : (
        <Image {...imageProps} alt={alt} fill sizes={sizes} onError={() => setFailed(true)} className={`object-cover ${imageClassName}`} />
      )}
    </div>
  );
}
