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

export const MEDIAPRESS: Post[] = [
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
    image: "aiu-anveshan_ghyfal",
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
    image: "Media-and_Press-1_j2lyyq",
  },
  {
    id: 3,
    priority: 5,
    featured: true,
    title:
      "LPU’s Team Reddix Wins 8th International World Robotics Championship Held at Delhi",
    publisher: "The Education Times",
    publisherLogo:
      "https://theeducationtimes.in/wp-content/uploads/2019/02/cropped-educationtimes-logo-1-1-1-1.png",
    date: "2024-09-21",
    summary:
      "Lovely Professional University's Team Reddix clinched victory at the 8th International World Robotics Championship-TechnoXian in New Delhi, outperforming 70 teams from over 55 countries in the robot hockey category.",
    url: "https://theeducationtimes.in/lpus-team-reddix-won-the-8th-international-world-robotics-championship-held-at-delhi/",
    tags: ["Technology", "Robotics", "Innovation", "Engineering"],
    author: "The Education Times News Bureau",
    authorAvatar: "",
    authorRole: "Staff Writer",
    image: "technoxian_vwtm30",
  },
  {
    id: 4,
    priority: 3,
    featured: false,
    title: "New Portable UV Racket Can Disinfect Surfaces Just by Waving",
    publisher: "Outlook India",
    publisherLogo:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuPJKtGIC_fQ72VmblHUaWWJKZwjR92Bq32A&s",
    date: "2020-04-17",
    summary:
      "A new portable UV racket has been developed to disinfect surfaces by simply waving it over them, offering a convenient solution for sanitization.",
    url: "https://www.outlookindia.com/newsscroll/covid19-new-potable-uv-racket-can-disinfect-surfaces-just-by-waving/1805473",
    tags: ["Technology", "Health", "Innovation", "COVID-19"],
    author: "Outlook Web Bureau",
    authorAvatar: "",
    authorRole: "Staff Writer",
    image: "uv-light-ac_htpjt1",
  },
  {
    id: 5,
    priority: 2,
    featured: true,
    title:
      "LPU Researcher Develop UV-Ray Based Device to Disinfect Air Through Air Conditioner",
    publisher: "Indiatimes",
    publisherLogo: "https://www.indiatimes.com/favicon.ico",
    date: "2020-09-15",
    summary:
      "Researchers at Lovely Professional University have developed a UV-ray based device that can be integrated with air conditioners to disinfect the air, aiming to reduce airborne transmission of viruses.",
    url: "https://www.indiatimes.com/technology/news/air-condition-ultraviolet-light-virus-killing-air-sanitizer-522834.html",
    tags: ["Technology", "Health", "Innovation", "COVID-19"],
    author: "Indiatimes Tech Desk",
    authorAvatar: "",
    authorRole: "Technology Desk",
    image: "uv-light-ac_htpjt1",
  },
  {
    id: 6,
    priority: 4,
    featured: true,
    title: "Lovely Professional University Students Build ‘Flying Farmer’",
    publisher: "Tribune India",
    publisherLogo: "https://www.tribuneindia.com/favicon.ico",
    date: "2019-02-10",
    summary:
      "Students from Lovely Professional University have designed a drone named 'Flying Farmer' to assist farmers in monitoring crops and spraying pesticides, aiming to enhance agricultural efficiency.",
    url: "https://www.tribuneindia.com/news/archive/jalandhar/lpu-students-design-drone-to-solve-farmers-real-life-problems-724266",
    tags: ["Agriculture", "Technology", "Innovation", "Drone"],
    author: "Tribune News Service",
    authorAvatar: "",
    authorRole: "Reporter",
    image: "flying-farmer_fp0xk8",
  },
  {
    id: 7,
    priority: 1,
    featured: true,
    title:
      "LPU Researchers Develop an IoT Device, 20Sec4Life, for Soap Dispensers",
    publisher: "Edex Live",
    publisherLogo: "https://www.edexlive.com/favicon.ico",
    date: "2020-10-14",
    summary:
      "An IoT-based device named '20Sec4Life' has been developed by LPU researchers to ensure individuals wash their hands for 20 seconds by playing a musical reminder, promoting better hygiene practices.",
    url: "https://www.edexlive.com/happening/2020/oct/14/lpustudent-builds-handwashing-machine-that-will-play-music-for-20-seconds-to-remind-you-to-wash-15225.html",
    tags: ["Health", "Innovation", "IoT", "COVID-19"],
    author: "Edex Live Desk",
    authorAvatar: "",
    authorRole: "Staff Writer",
    image: "20sec-for-life_q89m2n",
  },
];
