export interface Post {
  id: number;
  priority: number;
  featured: boolean;
  title: string;
  summary: string;
  publisher: string;
  publisherLogo: string;
  date: string;
  author: string;
  authorAvatar: string;
  authorRole: string;
  url: string;
  image: string;
  tags?: string[];
}

export const MEDIA_PRESS: Post[] = [
  {
    id: 1,
    priority: 6,
    featured: true,
    title:
      "LPU Innovators Triumphed at AIU International Anveshan 2025, Pioneering Solutions for a Better Future",
    publisher: "Happenings@LPU",
    publisherLogo: "https://www.lpu.in/images/logo.png",
    date: "2025-04-01",
    summary:
      "LPU teams TektonX and Steller excelled at AIU International Anveshan 2024-25, winning accolades for their innovative projects 'Annadata' and 'Classing', aimed at empowering farmers and enhancing education for marginalized communities.",
    url: "https://happenings.lpu.in/lpu-innovators-triumphed-at-aiu-international-anveshan-2025-pioneering-solutions-for-a-better-future/",
    tags: ["Innovation", "Education", "Social Impact", "Research"],
    author: "The Happenings Team",
    authorAvatar: "",
    authorRole: "Staff Writer",
    image: "aiu-anveshan_f7i3dj",
  },
  {
    id: 2,
    priority: 7,
    featured: true,
    title:
      "LPU Team Won the 7th Edition of Smart India Hackathon Grand Finale Concluded at LPU",
    publisher: "Happenings@LPU",
    publisherLogo: "https://www.lpu.in/images/logo.png",
    date: "2024-12-16",
    summary:
      "LPU's 'Stellar Six' team clinched victory at the Smart India Hackathon 2024 with their innovative app 'CareerPlus', offering personalized career guidance through AI-driven skill evaluation and gap analysis.",
    url: "https://happenings.lpu.in/lpu-team-won-the-7th-edition-of-smart-india-hackathon-grand-finale-concluded-at-lpu/",
    tags: ["Technology", "Innovation", "Career Development", "AI"],
    author: "The Happenings Team",
    authorAvatar: "",
    authorRole: "Staff Writer",
    image: "sih-career-plus_uf0n4b",
  },
];
