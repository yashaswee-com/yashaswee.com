export const POSITIONS_OF_RESPONSIBILITY: PositionOfResponsibility[] = [
  {
    id: 1,
    featured: true,
    title: "Head of Divisions",
    description:
      "Spearheaded 105+ membered team conducting 5+ Mega Events catering the academic and technical interests of 30K+ Students on the campus.",
    organization: "Wissen",
    icon: "users",
    duration: "Aug 2022 – Present",
    type: "Leadership",
    outcomes: [
      "Led a large student organization of 105+ members",
      "Organized 5+ mega events for 30,000+ students",
      "Enhanced academic and technical engagement on campus",
    ],
  },
  {
    id: 2,
    featured: false,
    title: "Delegate",
    description:
      "Represented as a delegate at Internnation, contributing to discussions and collaborations in innovation and technology.",
    organization: "Internnation",
    icon: "globe",
    duration: "2023",
    type: "Representation",
    outcomes: [
      "Engaged in international-level collaboration and dialogue",
      "Expanded network in research and innovation communities",
      "Represented student and technical perspectives globally",
    ],
  },
  {
    id: 3,
    featured: true,
    title: "Founder",
    description:
      "Boosted M.R.R for Startups and Content Creators, leading to a +20% increase in Revenue Growth through Customer Segmentation and Sentiment Analysis.",
    organization: "Final Take (Data First Marketing Sole Proprietorship)",
    icon: "rocket",
    duration: "Jan 2023 – Mar 2024",
    type: "Entrepreneurship",
    outcomes: [
      "Deployed data-driven advertisement optimization strategies",
      "Grew client R.O.A.S by 15% month-on-month",
      "Generated revenue exceeding INR 300K+ in one year",
      "Served a diverse international clientele",
    ],
  },
  {
    id: 4,
    featured: true,
    title: "Leader",
    description:
      "Led the Stellar Six team to win the Smart India Hackathon 2024 Senior Software Edition among 500+ Teams across the Nation.",
    organization: "Stellar Six",
    icon: "award",
    duration: "Jun 2024",
    type: "Team Leadership",
    outcomes: [
      "Won Smart India Hackathon 2024 Senior Software Edition",
      "Competed against 500+ national teams",
      "Delivered impactful, scalable software solutions under pressure",
    ],
  },
];

export interface PositionOfResponsibility {
  id: number;
  featured: boolean;
  title: string;
  description: string;
  organization: string;
  icon: string;
  duration: string;
  type: string;
  outcomes: string[];
}
