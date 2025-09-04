import { Highlight } from "@/types";

export type { Highlight };

export const HIGHLIGHTS: Highlight[] = [
  {
    id: "highlight-1",
    public: true,
    priority: 1,
    featured: true,
    title: "2 Open Source Contribution, Checkmate",
    description: "Description 1",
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
    id: "highlight-2",
    public: true,
    priority: 2,
    featured: true,
    title: "Internnation",
    description: "Description 2",
    image: "internnation_abys9s",
    related: [],
    url: "#",
  },
  {
    id: "highlight-3",
    public: true,
    priority: 3,
    featured: true,
    title: "Medium Article",
    description: "Description 3",
    image: "medium_lvqahe",
    related: [],
    url: "#",
  },
];

// Featured highlight is now just the first highlight from the array
export const FEATURED_HIGHLIGHT: Highlight = HIGHLIGHTS[0];
