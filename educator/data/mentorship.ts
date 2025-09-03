export const POSITIONS_OF_RESPONSIBILITY: PositionOfResponsibilityItem[] = [
  {
    id: 1,
    title: "Head of Divisions at Wissen",
    priority: 1,
    featured: true,
    description:
      "Led a 105+ membered student organization, driving academic and technical innovation through large-scale events.",
    image:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-1.svg",
    content:
      "As Head of Divisions at Wissen, Yashaswee spearheaded a 105+ membered team, successfully organizing 5+ mega events that impacted the academic and technical interests of 30,000+ students on campus. His leadership not only fostered collaboration but also created a vibrant ecosystem for innovation and student engagement, strengthening the university’s technical culture.",
    author: "Yashaswee Kesharwani",
    role: "Head of Divisions",
    organization: "Wissen",
    logo: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/logos/company/fictional-company-logo-2.svg",
    metrics: [
      {
        value: 105,
        unit: "+",
        label: "team members led",
        description: "Coordinated across multiple technical divisions",
      },
      {
        value: 30,
        unit: "K+",
        label: "students impacted",
        description: "Benefited through academic & technical events",
      },
    ],
  },
  {
    id: 2,
    title: "Delegate at Internnation",
    priority: 4,
    featured: false,
    description:
      "Represented as a delegate in global forums, contributing to innovation-driven discussions and collaborations.",
    image:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-1.svg",
    content:
      "Yashaswee served as a delegate at Internnation, engaging in international-level dialogues and collaborations on innovation and technology. This experience broadened his global perspective, expanded his professional network, and helped him represent student voices in the larger research and technology ecosystem.",
    author: "Yashaswee Kesharwani",
    role: "Delegate",
    organization: "Internnation",
    logo: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/logos/company/fictional-company-logo-2.svg",
    metrics: [
      {
        value: 1,
        unit: "",
        label: "global representation",
        description: "Contributed to international dialogues",
      },
      {
        value: 10,
        unit: "+",
        label: "collaborations initiated",
        description: "Across research and innovation communities",
      },
    ],
  },
  {
    id: 3,
    title: "Founder of Final Take",
    priority: 2,
    featured: true,
    description:
      "Built and scaled a data-driven marketing venture, generating INR 300K+ revenue within a year.",
    image:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-1.svg",
    content:
      "As Founder of Final Take (Data First Marketing), Yashaswee empowered startups and content creators by leveraging customer segmentation, sentiment analysis, and advertisement optimization strategies. Within a year, the venture generated INR 300K+ in revenue, serving international clients and consistently improving conversion rates and ROAS for partners.",
    author: "Yashaswee Kesharwani",
    role: "Founder",
    organization: "Final Take",
    logo: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/logos/company/fictional-company-logo-2.svg",
    metrics: [
      {
        value: 20,
        unit: "%",
        label: "revenue growth",
        description: "Achieved through data-driven marketing",
      },
      {
        value: 300,
        unit: "K+ INR",
        label: "revenue generated",
        description: "In one year serving global clientele",
      },
    ],
  },
  {
    id: 4,
    title: "Leader of Stellar Six",
    priority: 3,
    featured: true,
    description:
      "Led the Stellar Six team to national recognition, winning Smart India Hackathon 2024 among 500+ teams.",
    image:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-1.svg",
    content:
      "As Leader of Stellar Six, Yashaswee guided the team to victory at Smart India Hackathon 2024 Senior Software Edition, competing against 500+ national teams. Through his leadership, the team delivered scalable, high-impact software solutions under pressure, earning recognition as one of the top-performing teams in the nation.",
    author: "Yashaswee Kesharwani",
    role: "Leader",
    organization: "Stellar Six",
    logo: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/logos/company/fictional-company-logo-2.svg",
    metrics: [
      {
        value: 500,
        unit: "+",
        label: "teams outperformed",
        description: "At Smart India Hackathon 2024",
      },
      {
        value: 1,
        unit: "",
        label: "national hackathon victory",
        description: "Recognized at prestigious national level",
      },
    ],
  },
];

export interface PositionOfResponsibilityItem {
  id: number;
  title: string;
  priority: number;
  featured: boolean;
  description: string;
  image: string;
  content: string;
  author: string;
  role: string;
  organization: string;
  logo: string;
  metrics: Metric[];
}

export interface Metric {
  value: number;
  unit: string;
  label: string;
  description: string;
}
