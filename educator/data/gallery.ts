export interface GalleryItem {
  id: number;
  featured: boolean;
  priority: number;
  title: string;
  description?: string;
  href?: string;
  image: string; // Now contains Cloudinary public ID instead of full URL
  category: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [];
