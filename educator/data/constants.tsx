import {
  FaChrome,
  FaEnvelope,
  FaGithub,
  FaLinkedinIn,
  FaPhone,
  FaMedium,
  FaChartBar,
  FaCode,
  FaGraduationCap,
  FaProjectDiagram,
  FaTrophy,
  FaUsers,
  FaCamera,
  FaNewspaper,
  FaUserTie,
  FaQuestionCircle,
  FaClock,
  FaAward,
  FaComments,
  FaCogs,
  FaCertificate,
  FaStar,
  FaHeart,
} from "react-icons/fa";

import type { Person, SiteConfig } from "@/types";

export const EDUCATOR: Person = {
  firstName: "Yashaswee",
  lastName: "Kesharwani",
  fullName: "Yashaswee Kesharwani",
  email: "career.yashaswee@gmail.com",
  phone: "+916387408210",
  address: "The Grand Addiction, Green Valley, LPU, Phagwara, Punjab",
  city: "Phagwara",
  state: "Punjab",
  zip: "144401",
  country: "India",
  bio: "Yashaswee Kesharwani is a driven and versatile software engineer, entrepreneur, and innovator with a strong foundation in computer science and a proven track record of building impactful solutions. As the founder of Data First Marketing, he helped startups and creators grow revenues through data-driven strategies, while also excelling in competitive hackathons and international research conventions, winning national and global recognition. His projects span AI-powered platforms, interactive education tools, and accessible therapy applications, showcasing both technical depth and social impact. Yashaswee combines problem-solving, leadership, and teamwork to deliver meaningful results.",
  image:
    "https://res.cloudinary.com/dmkku8emk/image/upload/v1756879983/yashaswee-obbbgr_bbmtks.png",
  socialLinks: [
    {
      icon: <FaLinkedinIn />,
      href: "https://www.linkedin.com/in/yashaswee-kesharwani/",
      label: "LinkedIn",
      description: "Follow me on LinkedIn",
    },
    {
      icon: <FaGithub />,
      href: "https://github.com/career-yashaswee",
      label: "GitHub",
      description: "Follow me on GitHub",
    },
    {
      icon: <FaEnvelope />,
      label: "Email",
      description: "Send me an email",
      href: "mailto:career.yashaswee@gmail.com",
    },
    {
      icon: <FaPhone />,
      label: "Phone",
      description: "Call me",
      href: "tel:+916387408210",
    },
    {
      icon: <FaChrome />,
      label: "Website",
      description: "This is where you are!",
      href: "https://yashaswee.in",
    },
    {
      icon: <FaMedium />,
      label: "Medium",
      href: "https://medium.com/@yashaswee",
      description: "Follow me on Medium",
    },
  ],
  designation: "Student",
  department: "Computer Science and Engineering",
  university: "Lovely Professional University",
  location: "Phagwara, Punjab",
  featuredImage: "yashaswee-featured",
};
export const AUTHOR = {
  firstName: "Yashaswee",
  lastName: "Kesharwani",
  fullName: "Yashaswee Kesharwani",
  email: "acc.yashaswee@gmail.com",
  phone: "+916387408210",
  address: "The Grand Addiction, Green Valley, LPU, Phagwara, Punjab",
  city: "Phagwara",
  state: "Punjab",
  zip: "144401",
  country: "INDIA",
};

export const SITE: SiteConfig = {
  name: "Yashaswee Kesharwani's Portfolio",
  description:
    "Yashaswee Kesharwani's Portfolio - Aspiring Software Engineer, Innovator, and Entrepreneur",
  url: "https://yashaswee.classing.in",
  image:
    "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-1.svg",
  section: {
    community: {
      title: "Join My Community",
      description: "Connect with me, share experiences, and stay in the loop.",
      icon: <FaUsers />,
    },
    gallery: {
      title: "Gallery",
      description: "All the moments, captured, framed and threaded together",
      icon: <FaCamera />,
    },
    mediaPress: {
      title: "Media and Press",
      description: "My Footprints in the Media, you should follow",
      icon: <FaNewspaper />,
    },
    mentorshipImpact: {
      title: "Positions of Responsibility",
      description: "These are the Hats I've juggled in the past",
      icon: <FaUserTie />,
    },
    featuredProject: {
      title: "Projects",
      description: "Live End-to-End Full Stack Projects, that I've worked on",
      icon: <FaProjectDiagram />,
    },
    statistic: {
      title: "Statistics",
      description: "Here I am, Summarised in Numbers",
      icon: <FaChartBar />,
      link: {
        text: "Read the full impact report",
        url: "https://www.shadcnblocks.com",
      },
    },
    featuredPatent: {
      title: "Featured Achievements",
      description: "Achievements, that I'm proud of",
      icon: <FaTrophy />,
      buttons: {
        primary: {
          text: "Learn More",
          url: "#",
        },
        secondary: {
          text: "View All Patents",
          url: "#",
        },
      },
    },
    banner: {
      title:
        "Yashaswee Kesharwani is granted 100% Study Scholarship for pursuing Under Graduation based on exceptional Performance in A.I.U's Anveshan",
      description:
        "Yashaswee Kesharwani is granted 100% Study Scholarship for pursuing Under Graduation based on exceptional Performance in A.I.U's Anveshan",
      icon: <FaStar />,
    },
    logos: {
      title: "Trusted by these institutions",
      description: "Trusted by these institutions",
      icon: <FaHeart />,
    },
    badges: {
      title: "Badges",
      description: "Recognition and achievements from various platforms",
      icon: <FaAward />,
    },
    faq: {
      title: "Frequently Asked Questions",
      description:
        "Find answers to most common questions about me. Can't find what you're looking for? Contact me support team.",
      icon: <FaQuestionCircle />,
    },
    timeline: {
      title: "Timeline",
      description: "Here are the Recent Moments I am engaged in.",
      icon: <FaClock />,
    },
    achievement: {
      title: "Achievements",
      description: "Achievements, that I'm proud of",
      icon: <FaAward />,
      buttons: {
        primary: {
          text: "Learn More",
          url: "#",
        },
        secondary: {
          text: "View All Achievements",
          url: "#",
        },
      },
    },
    studentOutreach: {
      title: "Certifications",
      description:
        "Here are my valuable certifications and professional achievements.",
      icon: <FaCertificate />,
    },
    testimonial: {
      title: "Testimonials",
      description: "Don't take a word from me, hear what others say",
      icon: <FaComments />,
    },
    technology: {
      title: "Technology Stack",
      description:
        "Technologies and tools I use to build innovative solutions.",
      icon: <FaCogs />,
    },
    education: {
      title: "Education",
      description: "My educational background and academic achievements.",
      icon: <FaGraduationCap />,
    },
    projects: {
      title: "Projects",
      description: "My portfolio of projects and work.",
      icon: <FaCode />,
    },
    highlights: {
      title: "Highlights",
      description: "Key highlights and achievements.",
      icon: <FaStar />,
    },
    featuredAchievements: {
      title: "Featured Achievements",
      description: "Notable achievements and recognitions.",
      icon: <FaTrophy />,
    },
    positionOfResponsibilities: {
      title: "Positions of Responsibility",
      description: "Leadership roles and responsibilities held.",
      icon: <FaUserTie />,
    },
    certifications: {
      title: "Certifications",
      description: "Professional certifications and credentials.",
      icon: <FaCertificate />,
    },
    about: {
      title: "About",
      description: "Learn more about me and my background.",
      icon: <FaHeart />,
    },
    contact: {
      title: "Contact",
      description: "Get in touch with me.",
      icon: <FaEnvelope />,
    },
    cta: {
      title: "Call to Action",
      description: "Take action and connect with me.",
      icon: <FaStar />,
    },
  },
};
