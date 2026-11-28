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
} from "@/components/icons";
import { FooterSection } from "@/types";
import { brand } from "@/lib/config";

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
        href: "#achievements",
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
        href: brand.linkedin,
        icon: <FaLinkedin className="size-4" />,
      },
      {
        name: "GitHub",
        href: brand.github,
        icon: <FaGithub className="size-4" />,
      },
      {
        name: "Medium",
        href: brand.medium,
        icon: <FaMedium className="size-4" />,
      },
      {
        name: "Email",
        href: `mailto:${brand.email}`,
        icon: <FaEnvelope className="size-4" />,
      },
      {
        name: "Phone",
        href: `tel:${brand.phone}`,
        icon: <FaPhone className="size-4" />,
      },
    ],
  },
];
