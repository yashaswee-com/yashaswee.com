"use client";

import { CldImage as NextCldImage, CldImageProps } from "next-cloudinary";
import { useState } from "react";

import {
  extractPublicId,
  TRANSFORMATION_PRESETS,
  getResponsiveSizes,
} from "@/lib/cloudinary";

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
  transformation?: string;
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

/**
 * Parses transformation string into Cloudinary transformation object
 */
function parseTransformations(transformationString: string) {
  const transformations: any = {}; // eslint-disable-line @typescript-eslint/no-explicit-any

  if (!transformationString) return transformations;

  const parts = transformationString.split(",");

  parts.forEach((part) => {
    const [key, value] = part.split("_");
    if (key && value) {
      // Handle special cases
      if (key === "w") transformations.width = parseInt(value);
      else if (key === "h") transformations.height = parseInt(value);
      else if (key === "c") transformations.crop = value;
      else if (key === "g") transformations.gravity = value;
      else if (key === "b") transformations.background = value;
      else if (key === "q") transformations.quality = parseInt(value);
      else transformations[key] = value;
    }
  });

  return transformations;
}

/**
 * Wrapper component for next-cloudinary CldImage with consistent props and optimization
 */
export function CldImageWrapper({
  src,
  alt,
  className,
  priority = false,
  sizes,
  quality = 50,
  format = "auto",
  placeholder = "empty",
  loading = "lazy",
  transformation = "",
  preset,
  width,
  height,
  ...props
}: CldImageWrapperProps) {
  const [hasError, setHasError] = useState(false);

  // Check if src is already a public ID or a full Cloudinary URL
  let publicId = src;

  // If it looks like a full URL, extract the public ID
  if (src.startsWith("http")) {
    const extractedId = extractPublicId(src);
    if (!extractedId) {
      console.warn("Invalid Cloudinary URL provided to CldImageWrapper:", src);
      // Fallback to regular img tag for non-Cloudinary URLs
      return (
        <img
          src={src}
          alt={alt}
          className={className}
          width={width || 800}
          height={height || 600}
          loading={loading}
          {...props}
        />
      );
    }
    publicId = extractedId;
  }

  // Apply preset transformations if specified
  let finalTransformation = transformation;
  if (preset) {
    finalTransformation = TRANSFORMATION_PRESETS[preset];
  }

  // Parse transformations into proper object format
  const parsedTransformations = parseTransformations(finalTransformation);

  // Generate responsive sizes if width/height provided
  let responsiveWidth = width;
  let responsiveHeight = height;

  if (typeof width === "number" && typeof height === "number") {
    const sizes = getResponsiveSizes(Math.max(width, height));
    responsiveWidth = sizes.lg;
    responsiveHeight = sizes.lg;
  }

  // Provide default dimensions if not specified
  const finalWidth = responsiveWidth || width || 800;
  const finalHeight = responsiveHeight || height || 600;

  // Merge parsed transformations with width/height
  const finalTransformations = {
    ...parsedTransformations,
    width: finalWidth,
    height: finalHeight,
    quality: quality,
    format: format,
  };

  // If there was an error, fallback to regular img tag
  if (hasError) {
    return (
      <img
        {...finalTransformations}
        src={src}
        alt={alt}
        className={className}
        width={finalWidth}
        height={finalHeight}
        loading={loading}
        onError={() => setHasError(true)}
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

/**
 * Optimized CldImage component for logos and small images
 */
export function CldLogoImage({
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
}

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
