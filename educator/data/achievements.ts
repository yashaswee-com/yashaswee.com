export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 1,
    title: "Smart India Hackathon 2024 Winner",
    description:
      "Led and won the Smart India Hackathon 2024 Senior Software Edition among 500+ teams across the nation. Delivered an innovative, scalable software solution under tight deadlines, showcasing strong leadership and problem-solving abilities.",
    image: "sih_ufgnbu",
    url: "https://www.linkedin.com/posts/lovely-professional-university_proudvertos-smartindiahackathon2024-lpuinnovation-ugcPost-7280563249010429953-dveH",
    priority: 1,
    featured: true,
    number: "500+ Teams",
    date: "Jun 2024",
    status: "Winner",
    category: "Hackathon",
    rank: 1,
    cashPrize: 0,
    currency: "INR",
    icon: "award",
  },
  {
    id: 2,
    title: "International Winner at A.I.U’s Anveshan 2024",
    description:
      "Achieved international recognition by winning at A.I.U’s Anveshan 2024 Student Research Convention, competing across 100+ universities. Awarded a 100% study scholarship for exceptional performance and contribution to research-driven innovation.",
    image: "aiu-anveshan_gdpggr",
    url: "https://devfolio.co/projects/classing-9f7b",
    priority: 2,
    featured: true,
    number: "100+ Universities",
    date: "Mar 2024",
    status: "Winner",
    category: "Research Convention",
    rank: 1,
    cashPrize: 0,
    currency: "INR",
    icon: "globe",
  },
  {
    id: 3,
    title: "Hack This Fall 2024 – Second Place",
    description:
      "Secured Second Place at Hack This Fall 2024 Virtual Hackathon, competing among 200+ submissions across 45+ countries. Recognized for developing impactful, innovative technology that addressed real-world challenges.",
    image:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-1.svg",
    url: "https://happenings.lpu.in/mba-chai-wala-inspires-students-at-lpu/",
    priority: 3,
    featured: true,
    number: "200+ Submissions",
    date: "Oct 2024",
    status: "Second Place",
    category: "Hackathon",
    rank: 2,
    cashPrize: 0,
    currency: "INR",
    icon: "medal",
  },
  {
    id: 4,
    title: "Top 0.2% at Google Cloud Agentic AI Day 2025",
    description:
      "Ranked in the top 0.2% among 56,000+ entries at Google Cloud Agentic AI Day 2025. Demonstrated advanced skills in applying generative AI and cloud-based technologies to solve complex, real-world problems at scale.",
    image:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-1.svg",
    url: "https://www.linkedin.com/posts/activity-7285332758158090240-eU_5",
    priority: 4,
    featured: true,
    number: "56,000+ Entries",
    date: "Jan 2025",
    status: "Top 0.2%",
    category: "Global Competition",
    rank: 112, // approx top 0.2% out of 56k
    cashPrize: 0,
    currency: "INR",
    icon: "trophy",
  },
];

export interface Achievement {
  id: number;
  title: string;
  description: string;
  image: string;
  url: string;
  priority: number;
  featured: boolean;
  number: string;
  date: string;
  status: string;
  category: string;
  rank: number;
  cashPrize: number;
  currency: string;
  icon: string;
}
