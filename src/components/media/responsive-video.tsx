"use client";

import { useState, type VideoHTMLAttributes } from "react";
import { useReducedMotion } from "framer-motion";

type ResponsiveVideoProps = Omit<VideoHTMLAttributes<HTMLVideoElement>, "onError"> & {
  fallbackLabel?: string;
  frameClassName?: string;
};

export function ResponsiveVideo({ fallbackLabel = "Cinematic film unavailable", frameClassName = "", ...videoProps }: ResponsiveVideoProps) {
  const [failed, setFailed] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <div className={`relative isolate overflow-hidden bg-forest ${frameClassName}`}>
      {failed ? (
        <div className="absolute inset-0 grid place-items-center px-6 text-center text-xs uppercase tracking-[0.14em] text-ivory/60" role="img" aria-label={fallbackLabel}>
          {fallbackLabel}
        </div>
      ) : (
        <video {...videoProps} autoPlay={Boolean(videoProps.autoPlay && reduceMotion === false)} className="absolute inset-0 h-full w-full object-cover" onError={() => setFailed(true)} />
      )}
    </div>
  );
}
