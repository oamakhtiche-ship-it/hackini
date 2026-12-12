"use client";

import Image from "next/image";
import { useState } from "react";

interface FishImageProps {
  src: string;
  alt: string;
}

/** Fills its parent (parent must be `relative` with a height). */
export function FishImage({ src, alt }: FishImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    // Shown when the photo file is missing from /public/fish
    return (
      <svg
        viewBox="0 0 200 60"
        role="img"
        aria-label={alt}
        className="h-full w-full text-slate-500"
      >
        <path
          d="M10 30 C45 4, 130 4, 172 30 C130 56, 45 56, 10 30 Z"
          fill="#9fb4c9"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M172 30 L194 14 L194 46 Z"
          fill="#9fb4c9"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle cx="34" cy="27" r="2.5" fill="#0f2a4a" />
      </svg>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      loading="eager"
      sizes="(min-width: 640px) 320px, 100vw"
      style={{ objectFit: "contain" }}
      onError={() => setFailed(true)}
    />
  );
}