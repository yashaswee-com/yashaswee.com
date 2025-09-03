export const PUBLICATIONS_OPTIMIZED = [
  {
    id: 1,
    priority: 10,
    featured: true,
    title:
      "A Critical Review on the Role of Artificial Intelligence in Transforming the Transportation Sector",
    authors: [
      {
        name: "RA Choudhury",
        avatar: "https://example.com/avatars/ra_choudhury.jpg",
        affiliation: "Lovely Professional University",
      },
      {
        name: "M Singh",
        avatar: "https://example.com/avatars/m_singh.jpg",
        affiliation: "Lovely Professional University",
      },
      {
        name: "R Kumar",
        avatar: "https://example.com/avatars/r_kumar.jpg",
        affiliation: "Lovely Professional University",
      },
      {
        name: "R Devi",
        avatar: "https://example.com/avatars/r_devi.jpg",
        affiliation: "Lovely Professional University",
      },
      {
        name: "S Sharma",
        avatar: "https://example.com/avatars/s_sharma.jpg",
        affiliation: "Lovely Professional University",
      },
      {
        name: "J Singh",
        avatar: "https://example.com/avatars/j_singh.jpg",
        affiliation: "Lovely Professional University",
      },
      {
        name: "A Kumar",
        avatar: "https://example.com/avatars/a_kumar.jpg",
        affiliation: "Lovely Professional University",
      },
    ],
    journal: "Archives of Computational Methods in Engineering",
    year: 2025,
    doi: "10.1007/s11831-025-0001",
    abstract:
      "This paper critically examines the transformative impact of Artificial Intelligence on the transportation sector, highlighting advancements, challenges, and future prospects.",
    keywords: [
      "Artificial Intelligence",
      "Transportation",
      "Automation",
      "Smart Mobility",
    ],
    category: "Engineering",
    citations: 2,
    impactFactor: 1.801,
    openAccess: false,
    image: "cascade-multi-level-inverter_p2u4lo",
  },
  {
    id: 2,
    priority: 2,
    featured: true,
    title:
      "IoT, AI, and Blockchain: An Integrated System Investigation for Agriculture and Healthcare Units",
    authors: [
      {
        name: "M Singh",
        avatar: "https://example.com/avatars/m_singh.jpg",
        affiliation: "Lovely Professional University",
      },
      {
        name: "RA Choudhury",
        avatar: "https://example.com/avatars/ra_choudhury.jpg",
        affiliation: "Lovely Professional University",
      },
      {
        name: "S Chander",
        avatar: "https://example.com/avatars/s_chander.jpg",
        affiliation: "Lovely Professional University",
      },
    ],
    journal: "The Data-Driven Blockchain Ecosystem",
    year: 2022,
    doi: "10.1007/978-3-030-0002-1_10",
    abstract:
      "This study explores the integration of IoT, AI, and Blockchain technologies in agriculture and healthcare, proposing a unified system for enhanced efficiency and security.",
    keywords: [
      "IoT",
      "Artificial Intelligence",
      "Blockchain",
      "Agriculture",
      "Healthcare",
    ],
    category: "Technology",
    citations: 1,
    impactFactor: 0.503,
    openAccess: false,
    image: "article-paper-2_mskini",
  },
  {
    id: 3,
    priority: 3,
    featured: true,
    title:
      "Agricultural Waste and Mycelium Derived Biocomposite Materials: A Review",
    authors: [
      {
        name: "D Umrao",
        avatar: "https://example.com/avatars/d_umrao.jpg",
        affiliation: "Lovely Professional University",
      },
      {
        name: "P Yerraboina",
        avatar: "https://example.com/avatars/p_yerraboina.jpg",
        affiliation: "Lovely Professional University",
      },
      {
        name: "M Singh",
        avatar: "https://example.com/avatars/m_singh.jpg",
        affiliation: "Lovely Professional University",
      },
      {
        name: "RA Choudhury",
        avatar: "https://example.com/avatars/ra_choudhury.jpg",
        affiliation: "Lovely Professional University",
      },
    ],
    journal: "AIP Conference Proceedings",
    year: 2024,
    doi: "10.1063/5.0000003",
    abstract:
      "This review discusses the potential of agricultural waste and mycelium-based biocomposites as sustainable materials, focusing on their properties, fabrication methods, and applications.",
    keywords: [
      "Mycelium",
      "Biocomposite",
      "Agricultural Waste",
      "Sustainability",
    ],
    category: "Materials Science",
    citations: 1,
    impactFactor: 0.152,
    openAccess: false,
    image: "article-paper-2_mskini",
  },
];

export interface PublicationOptimized {
  id: number;
  priority: number;
  featured: boolean;
  title: string;
  authors: Array<{
    name: string;
    avatar: string;
    affiliation: string;
  }>;
  journal: string;
  year: number;
  doi: string;
  abstract: string;
  keywords: string[];
  category: string;
  citations: number;
  impactFactor: number;
  openAccess: boolean;
  image: string; // Now contains Cloudinary public ID instead of full URL
}
