/**
 * Utility functions for converting Cloudinary URLs to public IDs in data files
 */

import { extractPublicId } from "./cloudinary";

/**
 * Converts a Cloudinary URL to a public ID
 * @param url - Full Cloudinary URL
 * @returns Public ID or original URL if conversion fails
 */
export function convertToPublicId(url: string): string {
  const publicId = extractPublicId(url);
  return publicId || url;
}

/**
 * Converts an array of objects with Cloudinary URLs to use public IDs
 * @param data - Array of objects
 * @param imageKey - Key containing the image URL (default: 'image')
 * @returns Array with converted image URLs
 */
export function convertDataToPublicIds<
  T extends Record<string, unknown>,
  Key extends keyof T & string,
>(data: T[], imageKey: Key = "image" as Key): T[] {
  return data.map((item) => convertItemToPublicIds(item, [imageKey]));
}

/**
 * Converts a single object with Cloudinary URLs to use public IDs
 * @param item - Object with image URLs
 * @param imageKeys - Array of keys containing image URLs
 * @returns Object with converted image URLs
 */
export function convertItemToPublicIds<
  T extends Record<string, unknown>,
  Key extends keyof T & string,
>(item: T, imageKeys: readonly Key[] = ["image" as Key]): T {
  const converted = { ...item };

  imageKeys.forEach((key) => {
    const value = converted[key];
    if (typeof value === "string") {
      converted[key] = convertToPublicId(value) as T[Key];
    }
  });

  return converted;
}

/**
 * Cloudinary configuration for the project
 */
export const CLOUDINARY_CONFIG = {
  cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  version: process.env.NEXT_PUBLIC_CLOUDINARY_VERSION,
} as const;

/**
 * Common image transformations for different use cases
 */
export const IMAGE_TRANSFORMATIONS = {
  publication: "f_auto,q_auto,w_600,h_400,c_fill",
  patent: "f_auto,q_auto,w_500,h_300,c_fill",
  logo: "f_auto,q_auto,w_200,h_200,c_pad,b_white",
  gallery: "f_auto,q_auto,w_800,h_600,c_fill",
  hero: "f_auto,q_auto,w_1200,h_600,c_fill",
  thumbnail: "f_auto,q_auto,w_150,h_150,c_thumb,g_face",
} as const;
