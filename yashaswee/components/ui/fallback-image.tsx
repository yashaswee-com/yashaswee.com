"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

interface FallbackImageProps {
  src: string;
  alt: string;
  fallbackSrc?: string;
  className?: string;
  width?: number;
  height?: number;
  [key: string]: unknown;
}

export function FallbackImage({
  src,
  alt,
  fallbackSrc = "https://via.placeholder.com/400x300/6366f1/ffffff?text=Image+Not+Available",
  className,
  width,
  height,
  ...props
}: FallbackImageProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      setImgSrc(fallbackSrc);
    }
  };

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={cn(className)}
      width={width}
      height={height}
      onError={handleError}
      {...props}
    />
  );
}
