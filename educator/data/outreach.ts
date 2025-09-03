export const OUTREACH: OutreachItem[] = [
  {
    id: 1,
    priority: 6,
    featured: true,
    title: "Autonomous Robotics Bootcamp",
    description:
      "A comprehensive program focusing on autonomous vehicle systems, including SLAM, mechatronics, navigation, perception, and machine learning, culminating in a capstone project.",
    organization: "RISC",
    logo: "risc_smtdhm",
    tagline: "Shaping the future of intelligent machines",
    impact:
      "Trained 1,200+ students in real-time robot navigation and AI-based control systems",
    category: "Robotics",
    image: "risc_smtdhm",
  },
  {
    id: 2,
    priority: 5,
    featured: true,
    title: "Autonomous Robotics Bootcamp",
    description:
      "A comprehensive program focusing on autonomous vehicle systems, including SLAM, mechatronics, navigation, perception, and machine learning, culminating in a capstone project.",
    organization: "Innovertex",
    logo: "innovertex_u4ey5s",
    tagline: "Shaping the future of intelligent machines",
    impact:
      "Trained 1,200+ students in real-time robot navigation and AI-based control systems",
    category: "Robotics",
    image: "innovertex_u4ey5s",
  },
  {
    id: 3,
    priority: 4,
    featured: true,
    title: "Stellar Six",
    description:
      "An initiative merging biology and automation to develop bio-robots aiding in post-surgery rehabilitation across rural clinics.",
    organization: "Stellar Six",
    logo: "stellar-six_ltioh5",
    tagline: "Merging biology and automation for a healthier India",
    impact:
      "Developed 10+ bio-robots aiding in post-surgery rehabilitation across rural clinics",
    category: "Automation",
    image: "stellar-six_ltioh5",
  },
  {
    id: 4,
    priority: 2,
    featured: false,
    title: "Drone Innovation Lab",
    description:
      "A lab focused on redefining aerial automation for India's infrastructure through the development of autonomous drones.",
    organization: "Astronics",
    logo: "",
    tagline: "Redefining aerial automation for India’s infrastructure",
    impact:
      "Engineered autonomous drones used in 25+ smart city surveillance and delivery projects",
    category: "Automation",
    image: "https://www.astronics.com/images/drone_lab.jpg",
  },
  {
    id: 5,
    priority: 3,
    featured: true,
    title: "Industrial Robotics Workshop",
    description:
      "A workshop aimed at empowering students with next-gen manufacturing skills through hands-on experience with industrial robotics.",
    organization: "Reddix",
    logo: "reddix_cyvzij",
    tagline: "Empowering students with next-gen manufacturing skills",
    impact:
      "Collaborated with 15 Indian factories to deploy student-built robotic arms in automation",
    category: "Robotics",
    image: "reddix_cyvzij",
  },
  {
    id: 6,
    priority: 1,
    featured: false,
    title: "AI-Driven Automation Hackathons",
    description:
      "Hackathons focused on innovating automation solutions for real-world challenges, leading to numerous patents filed by students.",
    organization: "Inventix",
    logo: "",
    tagline: "Innovating automation solutions for real-world challenges",
    impact:
      "Hosted 20+ hackathons leading to 50+ automation patents filed by LPU students",
    category: "Innovation",
    image: "https://www.inventix.in/images/ai_hackathon.jpg",
  },
];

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
