export interface Highlight {
  id: number;
  priority: number;
  featured: boolean;
  title: string;
  description: string;
  image: string;
  related: Related[];
  url: string;
}

export const HIGHLIGHTS: Highlight[] = [
  {
    id: 1,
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
    id: 2,
    priority: 2,
    featured: true,
    title: "Internnation",
    description: "Description 2",
    image: "internnation_abys9s",
    related: [],
    url: "#",
  },
];

export interface Related {
  name: string;
  avatar: string;
  affiliation: string;
}
