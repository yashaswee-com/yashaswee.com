import { Highlight } from "@/types";

export type { Highlight };

export const HIGHLIGHTS: Highlight[] = [
  {
    id: "highlight-1",
    public: true,
    priority: 1,
    featured: true,
    title: "AI Application Pilot Testing - Classing",
    description:
      "Conducted Pilot Testing of our AI application Classing with 200+ students and teachers at Bhartiya Vidya Mandir, demonstrating real-world impact and educational technology innovation.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1757703795/ai-pilot-test_as3nad.png",
    related: [
      {
        name: "Bhartiya Vidya Mandir",
        avatar: "https://github.com/github.png",
        affiliation: "Educational Institution",
      },
      {
        name: "AI Application",
        avatar: "https://github.com/github.png",
        affiliation: "Classing",
      },
    ],
    url: "/projects/classing",
  },
  {
    id: "highlight-2",
    public: true,
    priority: 2,
    featured: true,
    title: "React Component Library - Clever-FAB",
    description:
      "Published a configurable React Component Library as a npm package Clever-FAB with 50+ Downloads (August 2025), contributing to the developer community with reusable UI components.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1757703793/clever-fab_qzzfss.png",
    related: [
      {
        name: "NPM",
        avatar: "https://github.com/github.png",
        affiliation: "Package Registry",
      },
      {
        name: "React",
        avatar: "https://github.com/github.png",
        affiliation: "Component Library",
      },
    ],
    url: "/projects/cleverfab",
  },
  {
    id: "highlight-3",
    public: true,
    priority: 3,
    featured: true,
    title: "2 Open Source Contribution, Checkmate",
    description:
      "Contributed to Checkmate, an open-source project by Bluewave Labs, making significant improvements to the codebase and enhancing functionality for the developer community.",
    image: "contribution_yn2svf",
    related: [
      {
        name: "Bluewave Labs",
        avatar: "https://github.com/bluewave-labs.png",
        affiliation: "Bluewave Labs",
      },
      {
        name: "Github",
        avatar: "https://github.com/github.png",
        affiliation: "Github",
      },
    ],
    url: "https://github.com/bluewave-labs/Checkmate/pull/2617",
  },
  {
    id: "highlight-4",
    public: true,
    priority: 4,
    featured: true,
    title: "Internnation",
    description:
      "Represented as a delegate in global forums, contributing to innovation-driven discussions and collaborations at the international level.",
    image: "internnation_abys9s",
    related: [],
    url: "/achievements#achievement-9",
  },
  {
    id: "highlight-5",
    public: true,
    priority: 5,
    featured: true,
    title: "Medium Article",
    description:
      "Published technical articles on Medium, sharing knowledge and insights about software development, AI, and technology trends with the developer community.",
    image: "medium_lvqahe",
    related: [],
    url: "https://medium.com/@yashaswee",
  },
];

// Featured highlight is now just the first highlight from the array
export const FEATURED_HIGHLIGHT: Highlight = HIGHLIGHTS[0];
