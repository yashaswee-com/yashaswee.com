/**
 * Cloudinary utility functions for URL parsing and transformation
 */

import { getCldImageUrl } from "next-cloudinary";

import { createLogger } from "@/lib/logger";

const logger = createLogger({ module: "lib/cloudinary" });

export interface CloudinaryConfig {
  cloudName: string;
  version?: string;
  transformations?: string;
}

export interface ImageTransformation {
  width?: number;
  height?: number;
  crop?: string;
  quality?: string | number;
  format?: string;
  gravity?: string;
  fetch_format?: string;
}

/**
 * Extracts the public ID from a Cloudinary URL
 * @param url - Full Cloudinary URL
 * @returns Public ID string or null if invalid
 */
export function extractPublicId(url: string): string | null {
  try {
    // Handle different Cloudinary URL formats
    const urlObj = new URL(url);

    // Check if it's a valid Cloudinary URL
    if (
      !urlObj.hostname.includes("cloudinary.com") &&
      !urlObj.hostname.includes("res.cloudinary.com")
    ) {
      return null;
    }

    // Extract path segments
    const pathSegments = urlObj.pathname.split("/");

    // Find the upload segment and get the public ID
    const uploadIndex = pathSegments.findIndex(
      (segment) => segment === "upload"
    );
    if (uploadIndex === -1 || uploadIndex + 2 >= pathSegments.length) {
      return null;
    }

    // Get the public ID (after version)
    const publicId = pathSegments.slice(uploadIndex + 2).join("/");

    // Remove file extension if present
    return publicId.replace(/\.[^/.]+$/, "");
  } catch {
    logger.warn("Invalid Cloudinary URL");
    return null;
  }
}

/**
 * Extracts Cloudinary configuration from a URL
 * @param url - Full Cloudinary URL
 * @returns CloudinaryConfig object
 */
export function extractCloudinaryConfig(url: string): CloudinaryConfig | null {
  try {
    const urlObj = new URL(url);
    const pathSegments = urlObj.pathname.split("/");

    const cloudName = urlObj.hostname.split(".")[0];
    const uploadIndex = pathSegments.findIndex(
      (segment) => segment === "upload"
    );

    if (uploadIndex === -1) {
      return null;
    }

    const version =
      uploadIndex + 1 < pathSegments.length
        ? pathSegments[uploadIndex + 1]
        : undefined;

    return {
      cloudName,
      version,
      transformations: urlObj.searchParams.get("t") || undefined,
    };
  } catch {
    logger.warn("Invalid Cloudinary URL");
    return null;
  }
}

/**
 * Builds a Cloudinary URL with transformations
 * @param publicId - Cloudinary public ID
 * @param config - Cloudinary configuration
 * @returns Formatted Cloudinary URL
 */
export function buildCloudinaryUrl(
  publicId: string,
  config: CloudinaryConfig,
  transformations: string = ""
): string {
  const { cloudName, version } = config;
  const baseUrl = `https://res.cloudinary.com/${cloudName}/image/upload`;
  const versionPath = version ? `/${version}` : "";
  const transformPath = transformations ? `/${transformations}` : "";

  return `${baseUrl}${transformPath}${versionPath}/${publicId}`;
}

/**
 * Generates responsive image sizes for different breakpoints
 * @param baseSize - Base size in pixels
 * @returns Object with responsive sizes
 */
export function getResponsiveSizes(baseSize: number) {
  return {
    sm: Math.round(baseSize * 0.75),
    md: baseSize,
    lg: Math.round(baseSize * 1.25),
    xl: Math.round(baseSize * 1.5),
    "2xl": Math.round(baseSize * 2),
  };
}

/**
 * Default Cloudinary transformations for optimization
 */
export const DEFAULT_TRANSFORMATIONS = {
  quality: "auto",
  format: "auto",
  fetch_format: "auto",
};

/**
 * Common transformation presets
 */
export const TRANSFORMATION_PRESETS = {
  thumbnail: "c_thumb,g_face,w_150,h_150",
  small: "w_300,h_300,c_fill",
  medium: "w_600,h_600,c_fill",
  large: "w_1200,h_1200,c_fill",
  hero: "w_1920,h_1080,c_fill",
  logo: "w_200,h_200,c_pad,b_white",
  avatar: "w_100,h_100,c_fill,g_face",
};

/**
 * Generates an optimized Cloudinary URL using getCldImageUrl
 * @param publicId - Cloudinary public ID
 * @param transformations - Image transformation options
 * @param config - Cloudinary configuration
 * @returns Optimized Cloudinary URL
 */
export function getOptimizedUrl(
  publicId: string,
  transformations: ImageTransformation,
  config: CloudinaryConfig
): string {
  try {
    // Only pass the properties that are known to work with getCldImageUrl
    const options: {
      src: string;
      width?: number;
      height?: number;
      quality?: string | number;
      format?: string;
    } = {
      src: publicId,
    };

    // Map only the basic properties that are safe
    if (transformations.width) options.width = transformations.width;
    if (transformations.height) options.height = transformations.height;
    if (transformations.quality) options.quality = transformations.quality;
    if (transformations.format) options.format = transformations.format;

    return getCldImageUrl(options);
  } catch (error) {
    logger.warn({ err: error }, "Failed to generate optimized URL:");
    // Fallback to basic URL
    return buildCloudinaryUrl(publicId, config);
  }
}

/**
 * Creates a fallback URL for existing Cloudinary URLs during transition
 * @param url - Original Cloudinary URL
 * @returns Fallback URL that maintains original functionality
 */
export function createFallbackUrl(url: string): string {
  try {
    const publicId = extractPublicId(url);
    if (!publicId) {
      return url; // Return original if we can't parse it
    }

    const config = extractCloudinaryConfig(url);
    if (!config) {
      return url; // Return original if we can't extract config
    }

    // Create a basic fallback URL with the public ID
    return buildCloudinaryUrl(publicId, config);
  } catch (error) {
    logger.warn({ err: error }, "Failed to create fallback URL:");
    return url; // Return original URL as last resort
  }
}
