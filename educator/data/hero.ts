export const HERO_ITEMS: HeroItem[] = [
  {
    id: 1,
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756888342/internnation_kzqoal.png",
    title: "Internnation National Law Governance Tour",
    description:
      "Represented as a delegate in global forums, contributing to innovation-driven discussions and collaborations.",
    featured: true,
    priority: 1,
    category: "Representation",
  },
];

export interface HeroItem {
  id: number;
  featured: boolean;
  priority: number;
  title: string;
  description?: string;
  href?: string;
  image: string;
  category: string;
}
