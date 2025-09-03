export const MENTORSHIP = [
  {
    id: 1,
    title: "Beyond Stars to the Stellar Six",
    priority: 2,
    featured: true,
    description:
      "Team Stellar Six flourished under Ruhul Sir’s mentorship, securing recognition in competitions and delivering impactful projects.",
    image:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-1.svg",
    content:
      "Under Ruhul Sir’s visionary mentorship, Team Stellar Six embarked on a transformative journey that redefined their capabilities. With his constant guidance and encouragement, the team was able to channel their creativity and technical expertise into winning national and international competitions.",
    author: "Yashaswee Kesharwani",
    role: "Leader",
    organization: "Stellar Six",
    logo: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/logos/company/fictional-company-logo-2.svg",
    metrics: [
      {
        value: 5,
        unit: "+",
        label: "national & international competitions won",
        description: "Recognized across prestigious platforms",
      },
      {
        value: 3,
        unit: "",
        label: "innovative projects delivered",
        description: "Designed with precision and impact",
      },
    ],
  },
  {
    id: 2,
    title: "Innovating the Future with Team Innovortex",
    priority: 1,
    featured: true,
    description:
      "Team Innovortex, led by Bhanu and Mansa, scaled new heights with funding support and global competition success.",
    image:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-1.svg",
    content:
      "Ruhul Sir’s mentorship empowered Team Innovortex to grow from a passionate group of innovators into a high-impact force in the student research ecosystem. With his strategic direction, the team successfully generated substantial funding that strengthened their ability to pursue ambitious ideas and execute them at scale. Their participation and victories in multiple national and international competitions stand as a testament to their commitment, perseverance, and the invaluable guidance they received. For Bhanu and Mansa, mentorship was not just about professional growth, but about cultivating the confidence and leadership needed to compete at a global level, turning challenges into opportunities for excellence.",
    author: "Bhanu Mahesh",
    role: "Leader",
    organization: "Team Innovortex",
    logo: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/logos/company/fictional-company-logo-2.svg",
    metrics: [
      {
        value: 10,
        unit: "L INR",
        label: "funding generated",
        description: "Secured through innovation and projects",
      },
      {
        value: 15,
        unit: "+",
        label: "national & international competitions won",
        description: "Achievements across global stages",
      },
    ],
  },
];

export interface MentorshipItem {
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
  metrics: {
    value: number;
    unit: string;
    label: string;
    description: string;
  }[];
}
