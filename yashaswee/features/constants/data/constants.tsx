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
} from "@/components/icons";
import type { Person, SiteConfig } from "@/types";
import { baseURL, brand } from "@/lib/config";

export const PROFILE: Person = {
  firstName: "Yashaswee",
  lastName: "Kesharwani",
  fullName: brand.name,
  email: brand.email,
  phone: brand.phone,
  address:
    process.env.NEXT_PUBLIC_PROFILE_ADDRESS ||
    "Lovely Professional University, Phagwara, Punjab",
  city: "Phagwara",
  state: "Punjab",
  zip: "144401",
  country: "India",
  bio: "Yashaswee Kesharwani is a driven and versatile software engineer, entrepreneur, and innovator with a strong foundation in computer science and a proven track record of building impactful solutions. As the founder of Data First Marketing, he helped startups and creators grow revenues through data-driven strategies, while also excelling in competitive hackathons and international research conventions, winning national and global recognition. His projects span AI-powered platforms, interactive education tools, and accessible therapy applications, showcasing both technical depth and social impact. Yashaswee combines problem-solving, leadership, and teamwork to deliver meaningful results.",
  image:
    process.env.NEXT_PUBLIC_PROFILE_IMAGE ||
    "https://res.cloudinary.com/dmkku8emk/image/upload/v1756879983/yashaswee-obbbgr_bbmtks.png",
  socialLinks: [
    {
      icon: <FaLinkedinIn />,
      href: brand.linkedin,
      label: "LinkedIn",
      description: "Follow me on LinkedIn",
    },
    {
      icon: <FaGithub />,
      href: brand.github,
      label: "GitHub",
      description: "Follow me on GitHub",
    },
    {
      icon: <FaEnvelope />,
      label: "Email",
      description: "Send me an email",
      href: `mailto:${brand.email}`,
    },
    {
      icon: <FaPhone />,
      label: "Phone",
      description: "Call me",
      href: `tel:${brand.phone}`,
    },
    {
      icon: <FaChrome />,
      label: "Website",
      description: "This is where you are!",
      href: baseURL,
    },
    {
      icon: <FaMedium />,
      label: "Medium",
      href: brand.medium,
      description: "Follow me on Medium",
    },
  ],
  designation: "Software Engineer",
  department: "Computer Science and Engineering",
  university: "Lovely Professional University",
  location: "Phagwara, Punjab",
  featuredImage: "yashaswee-featured",
};

export const EDUCATOR = PROFILE;
export const AUTHOR = {
  firstName: "Yashaswee",
  lastName: "Kesharwani",
  fullName: "Yashaswee Kesharwani",
  email: brand.email,
  phone: brand.phone,
  address: PROFILE.address,
  city: "Phagwara",
  state: "Punjab",
  zip: "144401",
  country: "INDIA",
};

export const SITE: SiteConfig = {
  name: brand.title,
  description: brand.description,
  url: baseURL,
  image:
    process.env.NEXT_PUBLIC_OG_IMAGE ||
    "/api/og/generate?title=Yashaswee%20Kesharwani%20%7C%20Full-Stack%20%26%20AI%20Software%20Engineer&description=Production-minded%20software%20engineering%20from%20Phagwara%2C%20India",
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
      description:
        "Leadership and engineering ownership across teams and communities",
      icon: <FaUserTie />,
    },
    featuredProject: {
      title: "Software Engineering Projects",
      description:
        "Production-minded full-stack products, platforms, and research systems",
      icon: <FaProjectDiagram />,
    },
    statistic: {
      title: "Impact in Numbers",
      description:
        "A concise view of the scale and outcomes of my engineering work",
      icon: <FaChartBar />,
      link: {
        text: "Read the full impact report",
        url: "/#achievements",
      },
    },
    featuredPatent: {
      title: "Featured Achievements",
      description: "Achievements, that I'm proud of",
      icon: <FaTrophy />,
      buttons: {
        primary: {
          text: "Learn More",
          url: "/achievements",
        },
        secondary: {
          text: "View All Patents",
          url: "/achievements",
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
        "Answers to common questions about my software engineering work, projects, and availability.",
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
          url: "/achievements",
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
        "Languages, frameworks, cloud services, and engineering tools I use to ship software.",
      icon: <FaCogs />,
    },
    education: {
      title: "Education",
      description: "My educational background and academic achievements.",
      icon: <FaGraduationCap />,
    },
    projects: {
      title: "Projects",
      description:
        "Full-stack engineering projects and production applications.",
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
      title: "Start a Conversation",
      description: "Discuss a role, project, or technical collaboration.",
      icon: <FaStar />,
    },
  },
};
