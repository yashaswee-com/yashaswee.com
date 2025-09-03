import { Highlight } from "./highlights";

export const FEATURED_HIGHLIGHT: Highlight = {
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
};
