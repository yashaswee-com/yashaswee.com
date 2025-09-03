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
    id: 1,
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
