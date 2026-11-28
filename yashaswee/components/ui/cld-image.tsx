"use client";

import { memo, useMemo, useState } from "react";
import type { ImgHTMLAttributes } from "react";

import { extractPublicId } from "@/lib/cloudinary";
import { cn } from "@/lib/utils";

export interface CldImageWrapperProps
  extends Omit<
    ImgHTMLAttributes<HTMLImageElement>,
    "src" | "width" | "height"
  > {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  quality?: number;
  format?: "auto" | "webp" | "avif" | "jpg" | "png";
  loading?: "lazy" | "eager";
  preset?:
    | "thumbnail"
    | "small"
    | "medium"
    | "large"
    | "hero"
    | "logo"
    | "avatar";
  width?: number;
  height?: number;
}

const IMAGE_PRESETS = {
  thumbnail: { width: 300, height: 200, quality: 80 },
  small: { width: 400, height: 400, quality: 75 },
  medium: { width: 800, height: 800, quality: 75 },
  large: { width: 1600, height: 1200, quality: 85 },
  hero: { width: 1920, height: 1080, quality: 90 },
  logo: { width: 200, height: 200, quality: 85 },
  avatar: { width: 100, height: 100, quality: 85 },
} as const;

// Note: parseTransformations function removed as it's not used in current implementation

/**
 * Wrapper component for next-cloudinary CldImage with consistent props and optimization
 */
function CldImageWrapperBase({
  src,
  alt,
  className,
  priority = false,
  sizes,
  quality = 50,
  format = "auto",
  loading = "lazy",
  preset,
  width,
  height,
  onLoad,
  onError,
  ...props
}: CldImageWrapperProps) {
  const [loadedSource, setLoadedSource] = useState<string | null>(null);
  const [failedSource, setFailedSource] = useState<string | null>(null);
  const presetValues = preset ? IMAGE_PRESETS[preset] : undefined;

  // Memoize expensive computations
  const { publicId, isNonCloudinaryUrl } = useMemo(() => {
    // Only try to extract public ID if src starts with http (is a URL)
    if (src.startsWith("http")) {
      const extractedId = extractPublicId(src);
      if (!extractedId) {
        return { publicId: src, isNonCloudinaryUrl: true };
      }
      return { publicId: extractedId, isNonCloudinaryUrl: false };
    }
    return { publicId: src, isNonCloudinaryUrl: false };
  }, [src]);

  const { finalWidth, finalHeight } = useMemo(() => {
    // Generate responsive sizes if width/height provided
    const responsiveWidth = width ?? presetValues?.width;
    const responsiveHeight = height ?? presetValues?.height;

    // Provide default dimensions if not specified
    return {
      finalWidth: responsiveWidth || 800,
      finalHeight: responsiveHeight || 600,
    };
  }, [height, presetValues?.height, presetValues?.width, width]);

  const imageUrl = useMemo(() => {
    if (isNonCloudinaryUrl) return src;

    const cloudName =
      process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "dmkku8emk";
    const transformations = [
      "c_limit",
      `w_${finalWidth}`,
      `h_${finalHeight}`,
      `f_${format}`,
      `q_${presetValues?.quality ?? quality}`,
    ].join(",");

    return `https://res.cloudinary.com/${cloudName}/image/upload/${transformations}/${publicId}`;
  }, [
    finalHeight,
    finalWidth,
    format,
    isNonCloudinaryUrl,
    presetValues?.quality,
    publicId,
    quality,
    src,
  ]);

  const imageSrcSet = useMemo(() => {
    if (isNonCloudinaryUrl) return undefined;

    const cloudName =
      process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "dmkku8emk";
    const widths = [320, 480, 768, 1024, 1280, 1920].filter(
      (candidate) => candidate <= finalWidth
    );
    if (widths.length === 0 || widths[widths.length - 1] !== finalWidth) {
      widths.push(finalWidth);
    }

    return widths
      .map((imageWidth) => {
        const imageHeight = Math.max(
          1,
          Math.round((finalHeight / finalWidth) * imageWidth)
        );
        const transformations = [
          "c_limit",
          `w_${imageWidth}`,
          `h_${imageHeight}`,
          `f_${format}`,
          `q_${presetValues?.quality ?? quality}`,
        ].join(",");

        return `https://res.cloudinary.com/${cloudName}/image/upload/${transformations}/${publicId} ${imageWidth}w`;
      })
      .join(", ");
  }, [
    finalHeight,
    finalWidth,
    format,
    isNonCloudinaryUrl,
    presetValues?.quality,
    publicId,
    quality,
  ]);

  const hasError = failedSource === imageUrl;
  const isLoading = loadedSource !== imageUrl && !hasError;
  const placeholderUrl = `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${finalWidth}" height="${finalHeight}" viewBox="0 0 ${finalWidth} ${finalHeight}"><rect width="100%" height="100%" fill="#e5e7eb"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#6b7280" font-family="sans-serif" font-size="18">Image unavailable</text></svg>`
  )}`;

  return (
    <img
      src={hasError ? placeholderUrl : imageUrl}
      srcSet={hasError ? undefined : imageSrcSet}
      alt={alt}
      width={finalWidth}
      height={finalHeight}
      className={cn(
        className,
        "transition-opacity duration-300",
        isLoading && "animate-pulse bg-muted text-transparent"
      )}
      loading={priority ? undefined : loading}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      sizes={sizes ?? `(max-width: 767px) 100vw, ${finalWidth}px`}
      onLoad={(event) => {
        setLoadedSource(imageUrl);
        onLoad?.(event);
      }}
      onError={(event) => {
        if (!hasError) setFailedSource(imageUrl);
        onError?.(event);
      }}
      {...props}
    />
  );
}

const CldImageWrapper = memo(CldImageWrapperBase);

export { CldImageWrapper };

/**
 * Optimized CldImage component for logos and small images
 */
const CldLogoImage = memo(function CldLogoImageBase({
  src,
  alt,
  className,
  ...props
}: Omit<CldImageWrapperProps, "preset">) {
  return (
    <CldImageWrapper
      src={src}
      alt={alt}
      className={className}
      preset="logo"
      quality={85}
      format="auto"
      {...props}
    />
  );
});

export { CldLogoImage };

/**
 * Optimized CldImage component for hero/banner images
 */
export function CldHeroImage({
  src,
  alt,
  className,
  ...props
}: Omit<CldImageWrapperProps, "preset">) {
  return (
    <CldImageWrapper
      src={src}
      alt={alt}
      className={className}
      preset="hero"
      quality={90}
      format="auto"
      priority={true}
      {...props}
    />
  );
}

/**
 * Optimized CldImage component for thumbnails
 */
export function CldThumbnailImage({
  src,
  alt,
  className,
  ...props
}: Omit<CldImageWrapperProps, "preset">) {
  return (
    <CldImageWrapper
      src={src}
      alt={alt}
      className={className}
      preset="thumbnail"
      quality={80}
      format="auto"
      {...props}
    />
  );
}
