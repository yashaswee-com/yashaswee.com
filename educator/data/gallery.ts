export interface GalleryItem {
  id: number;
  featured: boolean;
  priority: number;
  title: string;
  description?: string;
  href?: string;
  image: string;
  category: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    featured: true,
    priority: 10,
    title: "LPU Triumphs at IIT Mandi's Xpecto'25",
    description:
      "LPU students secured 13 top positions at IIT Mandi's national tech fest, showcasing innovations in robotics, AI, and autonomous vehicles.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756077814/india-skills_tszgps.png",
    category: "Event",
  },
  {
    id: 2,
    featured: true,
    priority: 6,
    title: "Innovative Five Hole-Five Probe Flow Analyzer",
    description:
      "B.Tech Aerospace Engineering students developed a unique instrument to measure flow velocity and pressure for aircraft applications.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756077814/india-skills_tszgps.png",
    category: "Project",
  },
  {
    id: 4,
    featured: true,
    priority: 9,
    title: "Victory at AIU International Anveshan 2025",
    description:
      "LPU's Team TektonX and Team Steller emerged victorious at AIU's International Anveshan, earning accolades for their transformative solutions.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756077814/india-skills_tszgps.png",
    category: "Competition",
  },
  {
    id: 5,
    featured: true,
    priority: 8,
    title: "Smart India Hackathon 2024 Grand Finale",
    description:
      "LPU hosted the grand finale of the 7th edition of Smart India Hackathon, where the 'Stellar Six' team won with their CareerPlus app.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756077814/india-skills_tszgps.png",
    category: "Hackathon",
  },
  {
    id: 6,
    featured: true,
    priority: 2,
    title: "India Skills",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756077814/india-skills_tszgps.png",
    category: "Award",
  },
  {
    id: 7,
    featured: true,
    priority: 2,
    title: "India Skills",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756077814/india-skills_tszgps.png",
    category: "Award",
  },
  {
    id: 8,
    featured: true,
    priority: 2,
    title: "Dare to Innovate – A Precursor to KAVACH 2023",
    image:
      "https://res.cloudinary.com/dtsszxj03/image/upload/v1748588340/Dare-to-Innovate-A-precursor-to-KAVACH-2023_gdypzx.jpg",
    category: "Award",
  },
  {
    id: 9,
    featured: true,
    priority: 2,
    title:
      "750+ Innovative Projects showcased at LPU’s annual ‘Innovation & Graduating Project Expo- ‘INNOTEK’",
    image:
      "https://res.cloudinary.com/dtsszxj03/image/upload/v1748590334/LPU-Pro-Chancellor-Rashmi-Mittal-and-other-staff-members-scaled_izoeqw.jpg",
    category: "Award",
  },
];
