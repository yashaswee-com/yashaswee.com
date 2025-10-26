"use client";

import { CldImage as NextCldImage, CldImageProps } from "next-cloudinary";
import { useState, memo, useMemo } from "react";

import { extractPublicId, getResponsiveSizes } from "@/lib/cloudinary";

export interface CldImageWrapperProps extends Omit<CldImageProps, "src"> {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  quality?: number;
  format?: "auto" | "webp" | "avif" | "jpg" | "png";
  placeholder?: "blur" | "empty";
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
  placeholder = "empty",
  loading = "lazy",
  width,
  height,
  ...props
}: CldImageWrapperProps) {
  const [hasError, setHasError] = useState(false);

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
    let responsiveWidth = width;
    let responsiveHeight = height;

    if (typeof width === "number" && typeof height === "number") {
      const sizes = getResponsiveSizes(Math.max(width, height));
      responsiveWidth = sizes.lg;
      responsiveHeight = sizes.lg;
    }

    // Provide default dimensions if not specified
    return {
      finalWidth: responsiveWidth || width || 800,
      finalHeight: responsiveHeight || height || 600,
    };
  }, [width, height]);

  // Note: Individual props are used instead of merged transformations object

  // If source is non-Cloudinary URL, return regular img
  if (isNonCloudinaryUrl) {
    return (
      <img
        src={src}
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
    <NextCldImage
      src={publicId}
      alt={alt}
      width={finalWidth}
      height={finalHeight}
      className={className}
      priority={priority}
      sizes={sizes}
      quality={quality}
      format={format}
      placeholder={placeholder}
      loading={priority ? undefined : loading}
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
