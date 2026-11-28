"use client";

import { memo, useMemo, useState } from "react";
import type { ImgHTMLAttributes } from "react";

import { extractPublicId } from "@/lib/cloudinary";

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
  ...props
}: CldImageWrapperProps) {
  const [hasError, setHasError] = useState(false);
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

  // If source is non-Cloudinary URL, return regular img
  if (isNonCloudinaryUrl) {
    return (
      <img
        src={imageUrl}
        alt={alt}
        className={className}
        width={finalWidth}
        height={finalHeight}
        loading={loading}
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.src = `https://placehold.co/${finalWidth}x${finalHeight}/6366f1/ffffff?text=Image+Not+Available`;
        }}
        {...props}
      />
    );
  }

  // If there was an error, fallback to placeholder image
  if (hasError) {
    return (
      <img
        src="https://via.placeholder.com/400x300/6366f1/ffffff?text=Image+Not+Available"
        alt={alt}
        className={className}
        width={finalWidth}
        height={finalHeight}
        loading={loading}
        {...props}
      />
    );
  }

  return (
    <img
      src={imageUrl}
      alt={alt}
      width={finalWidth}
      height={finalHeight}
      className={className}
      loading={priority ? undefined : loading}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      sizes={sizes ?? `(max-width: 767px) 100vw, ${finalWidth}px`}
      onError={() => setHasError(true)}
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
