export interface Logo {
  id: string;
  description: string;
  image: string;
  className?: string;
}
// Logos are not working as expected, so we are using the default logos
export const LOGOS: Logo[] = [
  {
    id: "logo-1",
    description: "Logo 1",
    image:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/logos/astro-wordmark.svg",
    className: "h-7 w-auto",
  },
  {
    id: "logo-2",
    description: "Logo 2",
    image:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/logos/figma-wordmark.svg",
    className: "h-7 w-auto",
  },
  {
    id: "logo-3",
    description: "Logo 3",
    image:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/logos/nextjs-wordmark.svg",
    className: "h-7 w-auto",
  },
];
