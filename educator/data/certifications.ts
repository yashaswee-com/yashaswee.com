export interface OutreachItem {
  id: number;
  priority: number;
  featured: boolean;
  title: string;
  description: string;
  image: string;
  organization: string;
  logo: string;
  tagline: string;
  impact: string;
  category: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 1,
    priority: 1,
    featured: true,
    title: "Generative AI and LLMs: Architecture and Data Preparation",
    description:
      "An online non-credit course authorized by IBM and offered through Coursera",
    image: "ibm-generative-ai_xgm7m3",
    organization: "IBM",
    logo: "ibm",
    verificationUrl: "https://coursera.org/verify/TRENWVXSEDKV",
    dateOfCompletion: "29-08-2025",
  },
  {
    id: 2,
    priority: 1,
    featured: true,
    title: "Building Generative AI Powered Applications with Python",
    description:
      "An online non-credit course authorized by IBM and offered through Coursera",
    image: "ibm-python_sccf30",
    organization: "IBM",
    logo: "ibm",
    verificationUrl: "https://coursera.org/verify/TRENWVXSEDKV",
    dateOfCompletion: "29-08-2025",
  },
  {
    id: 3,
    priority: 1,
    featured: true,
    title: "Naukri Campus Young Turks",
    description:
      "For Scoring 99.79% percentile in Naukri Campus Young Turks. India's Largest Skill Contest",
    image: "young-turks_vwx5im",
    organization: "Naukri Campus",
    logo: "naukri-campus",
    verificationUrl: "https://coursera.org/verify/TRENWVXSEDKV",
    dateOfCompletion: "11-10-2024",
  },
];

export interface CertificationItem {
  id: number;
  priority: number;
  featured: boolean;
  title: string;
  description: string;
  image: string;
  organization: string;
  logo: string;
  verificationUrl: string;
  dateOfCompletion: string;
}
