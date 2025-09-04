import {
  FaChrome,
  FaEnvelope,
  FaGithub,
  FaLinkedinIn,
  FaPhone,
  FaMedium,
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
  country: "INDIA",
  bio: "Yashaswee Kesharwani is a driven and versatile software engineer, entrepreneur, and innovator with a strong foundation in computer science and a proven track record of building impactful solutions. As the founder of Data First Marketing, he helped startups and creators grow revenues through data-driven strategies, while also excelling in competitive hackathons and international research conventions, winning national and global recognition. His projects span AI-powered platforms, interactive education tools, and accessible therapy applications, showcasing both technical depth and social impact. Yashaswee combines problem-solving, leadership, and teamwork to deliver meaningful results.",
  image: "ruhul-upscale_iujpvx",
  socialLinks: [
    {
      icon: <FaLinkedinIn />,
      href: "https://www.linkedin.com/in/ruhul-amin-choudhury-a42455140/",
      label: "LinkedIn",
      description: "Follow me on LinkedIn",
    },
    {
      icon: <FaGithub />,
      href: "https://github.com/career-yashaswee",
      label: "Github",
      description: "Follow me on Github",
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
      href: "yashaswee.in",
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
  featuredImage: "ruhul-wwl_1_jltlfs",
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
    "Yashaswee Kesharwani's Portfolio - Software Engineer, Entrepreneur, and Innovator",
  url: "https://yashaswee.in",
  image:
    "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-1.svg",
  section: {
    community: {
      title: "Join My Community",
      description: "Connect with me, share experiences, and stay in the loop.",
    },
    gallery: {
      title: "Gallery",
      description: "Gallery Description",
    },
    mediaPress: {
      title: "Media and Press",
      description: "My Footprints in the Media, you should follow",
    },
    mentorshipImpact: {
      title: "Positions of Responsibility",
      description: "These are the Hats I've juggled in the past",
    },
    featuredProject: {
      title: "Projects",
      description: "Discover the latest projects that we have worked on.",
    },
    statistic: {
      title: "Statistics",
      description: "Here is I am, summarised in numbers",
      link: {
        text: "Read the full impact report",
        url: "https://www.shadcnblocks.com",
      },
    },
    featuredPatent: {
      title: "Featured Achievements",
      description: "Achievements, that I'm proud of",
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
      link: {
        text: "Read Letter",
        url: "/contact",
      },
    },
    logos: {
      title: "Trusted by these institutions",
      description: "Trusted by these institutions",
    },
    faq: {
      title: "Frequently Asked Questions",
      description:
        "Find answers to most common questions about me. Can't find what you're looking for? Contact me support team.",
    },
    timeline: {
      title: "Timeline",
      description: "Get the latest updates and improvements to our platform.",
    },
    achievement: {
      title: "Featured Achievements",
      description: "Achievements, that I'm proud of",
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
    },
    testimonial: {
      title: "Testimonials",
      description: "Discover the latest testimonials that we have worked on.",
    },
    patents: {
      title: "Patents",
      description: "Discover the latest patents that we have worked on.",
    },
    technology: {
      title: "Technology Stack",
      description:
        "Technologies and tools I use to build innovative solutions.",
    },
  },
};
