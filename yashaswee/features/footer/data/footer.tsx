import {
  FaHome,
  FaUser,
  FaProjectDiagram,
  FaTrophy,
  FaClock,
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaMedium,
  FaPhone,
} from "react-icons/fa";

import { FooterSection } from "@/types";

export type { FooterSection };

export const FOOTER_SECTIONS: FooterSection[] = [
  {
    title: "Sections",
    links: [
      { name: "Home", href: "#hero", icon: <FaHome className="size-4" /> },
      { name: "About", href: "#about", icon: <FaUser className="size-4" /> },
      {
        name: "Projects",
        href: "#projects",
        icon: <FaProjectDiagram className="size-4" />,
      },
      {
        name: "Achievements",
        href: "#featured-achievements",
        icon: <FaTrophy className="size-4" />,
      },
      {
        name: "Timeline",
        href: "#timeline",
        icon: <FaClock className="size-4" />,
      },
      {
        name: "Contact",
        href: "#contact",
        icon: <FaEnvelope className="size-4" />,
      },
    ],
  },
  {
    title: "Socials",
    links: [
      {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/yashaswee/",
        icon: <FaLinkedin className="size-4" />,
      },
      {
        name: "GitHub",
        href: "https://github.com/career-yashaswee",
        icon: <FaGithub className="size-4" />,
      },
      {
        name: "Medium",
        href: "https://medium.com/@yashaswee",
        icon: <FaMedium className="size-4" />,
      },
      {
        name: "Email",
        href: "mailto:career.yashaswee@gmail.com",
        icon: <FaEnvelope className="size-4" />,
      },
      {
        name: "Phone",
        href: "tel:+916387408210",
        icon: <FaPhone className="size-4" />,
      },
    ],
  },
];
