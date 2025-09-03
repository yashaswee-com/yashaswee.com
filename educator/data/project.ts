export const PROJECTS: Project[] = [
  {
    id: 1,
    priority: 20,
    featured: true,
    title: "Innoseum",
    tagline: "The Museum of Innovation at LPU",
    description:
      "Innoseum is the Museum of Innovation in Lovely Professional University, setup by Department of Student Research and Project under the 2025's flagship EDU Revolution initiative. It showcases student-led innovations across various moment classes, highlighting practical solutions and technological advancements while promoting creativity, research, and hands-on learning among students. The platform features achievements, projects, teams, mentors, and moments that demonstrate the university's commitment to fostering innovation and entrepreneurship.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756927461/clever-fab-proj_kbnckk.png",
    video: "https://youtu.be/innoseum-demo",
    technologies: [
      { name: "Next.js", icon: "nextjs" },
      { name: "React", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Vercel", icon: "vercel" },
      { name: "Cloudinary", icon: "cloudinary" },
      { name: "Responsive Design", icon: "responsive" },
      { name: "Modern UI/UX", icon: "design" },
    ],
    status: "published",
    year: "2025",
    collaborators: [
      {
        name: "Yashaswee Kesharwani",
        avatar: "yashaswee.jpg",
        role: "Full Stack Developer & Creator",
      },
    ],
    link: "https://innoseum.vercel.app/",
    progress: 100,
    accordion: [
      {
        title: "Project Overview",
        content:
          "Innoseum serves as a comprehensive digital museum showcasing the innovative achievements of Lovely Professional University students. The platform features multiple sections including achievements (1.1CR+ package offers, international competitions), featured projects (HexDoc, Lifefly Medical Drone, Classing, Flying Farmer, Pinaka, Robotic Arm), top teams (Risc, Innovertex, Stellar Six, Kaizel Industries), and mentor profiles. It's designed to inspire current and prospective students while highlighting the university's commitment to innovation and research.",
      },
      {
        title: "Key Features & Sections",
        content:
          "• Achievement Showcase: 1.1CR+ package offers, ISIE GoKarting Champion, TechnoXian World Robotic Champion, SIH National Winner\n• Featured Projects: HexDoc (Disaster Response), Lifefly Medical Drone (Remote Healthcare), Classing (Science Education), Flying Farmer (Precision Farming), Pinaka (Model Rocketry), Robotic Arm (Industrial Automation)\n• Team Profiles: Risc, Innovertex, Stellar Six, Kaizel Industries, Reddix, Pinaka, Sky Guard, SciDivine\n• Top Hackers: Betireddy Naga Vamsi Reddy, Bhanu Mahesh, Tanishq Upmanu, Yashaswee Kesharwani\n• Mentor Network: Mr. Ruhul Amin Choudhary, Dr. Mandeep Singh Saini\n• Statistics Dashboard: 1.1CR+ Package, 2CR+ Project Funding, 5+ International & National Awards, 10+ Advanced Projects",
      },
      {
        title: "Impact & Achievements",
        content:
          "Innoseum has successfully created a centralized platform for showcasing student innovations and achievements at LPU. The platform highlights remarkable accomplishments including 1.1CR+ package offers, international robotic championships, national hackathon victories, and significant project funding. It serves as an inspiration for current students and a recruitment tool for potential employers, demonstrating the university's commitment to fostering innovation, research, and practical learning. The platform is part of the 2025 EDU Revolution initiative and has become a key component of the Department of Student Research and Project's outreach efforts.",
      },
    ],
  },
  {
    id: 2,
    priority: 15,
    featured: true,
    title: "CleverFAB",
    tagline: "AI Agent for Your Landing Page",
    description:
      "CleverFAB is a modern, feature-rich AI chatbot component for React applications that transforms your landing page into an interactive conversation hub. Built with React 19, TypeScript, and Google's Gemini AI, it provides a complete solution for integrating conversational AI into web applications with voice input, text-to-speech, file upload, and seamless AI interactions.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756927461/clever-fab-proj_kbnckk.png",
    video: "https://youtu.be/clever-fab-demo",
    technologies: [
      { name: "React 19", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Google Gemini AI", icon: "google" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Zustand", icon: "javascript" },
      { name: "Voice Input/Output", icon: "microphone" },
      { name: "File Upload", icon: "upload" },
      { name: "Markdown Rendering", icon: "markdown" },
    ],
    status: "published",
    year: "2024",
    collaborators: [
      {
        name: "Yashaswee Kesharwani",
        avatar: "yashaswee.jpg",
        role: "Full Stack Developer & Creator",
      },
    ],
    link: "https://www.npmjs.com/package/clever-fab",
    progress: 100,
    accordion: [
      {
        title: "Technical Details",
        content:
          "CleverFAB is built with React 19 and TypeScript, featuring Google's Gemini 2.0 Flash model for AI conversations. It includes voice input/output capabilities, file upload support, rich markdown rendering with code highlighting, conversation history with local storage, and real-time analytics. The component is fully responsive with mobile-first design, supports dark/light themes, and includes keyboard shortcuts and accessibility features.",
      },
      {
        title: "Key Features",
        content:
          "• AI-Powered Conversations with Google Gemini 2.0 Flash\n• Voice Input & Output (Speech-to-text and text-to-speech)\n• File Upload Support for images, documents, and multimedia\n• Rich Markdown Rendering with code highlighting\n• Conversation History with persistent local storage\n• Real-time Analytics and usage tracking\n• Responsive Design with mobile-first approach\n• Modern UI with Tailwind CSS and theme support\n• Keyboard Shortcuts (Cmd/Ctrl+C to toggle, Escape to close)\n• WCAG compliant accessibility features",
      },
      {
        title: "Impact & Achievements",
        content:
          "CleverFAB has been published as an npm package and is designed to help businesses transform their landing pages into interactive conversation hubs. The component reduces the time from impression to product conversation to 30 seconds or less. It's particularly useful for e-commerce landing pages, SaaS product demos, and portfolio websites, providing a complete solution for integrating conversational AI into web applications.",
      },
    ],
  },
  {
    id: 3,
    priority: 10,
    featured: true,
    title: "CareerPlus",
    tagline: "Right Careers in Right Way",
    description:
      "CareerPlus is an adaptive career GPS combining real-time analytics, VR simulations, and AI-driven diagnostics to guide India’s youth into the right careers in the right ways. It features 360° career assistants, bias-aware evaluations, and NSQF-mapped skill ontologies, reimagining employability through immersive learning and data intelligence.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756927461/clever-fab-proj_kbnckk.png",
    video: "https://youtu.be/promo_video_link",
    technologies: [
      { name: "VR Simulations", icon: "view_in_ar" },
      { name: "AI/ML Diagnostics", icon: "psychology" },
      { name: "Web Development", icon: "language" },
      { name: "Real-time Analytics", icon: "analytics" },
      { name: "Skill Ontology Mapping", icon: "hub" },
    ],
    status: "ongoing",
    year: "2025",
    collaborators: [
      {
        name: "Yashaswee Kesharwani",
        avatar: "bhanu_mahesh.jpg",
        role: "Full Stack Developer",
      },
      {
        name: "Smita Rani Satapathy",
        avatar: "manasa.jpg",
        role: "Frontend Developer",
      },
      {
        name: "Ashmin Bhaumik",
        avatar: "manish_kumar.jpg",
        role: "Backend Developer",
      },
      { name: "Badal Gupta", avatar: "aman.jpg", role: "AI/ML Developer" },
      { name: "Nandini Tak", avatar: "aman.jpg", role: "Frontend Developer" },
      {
        name: "Prathamesh Patel",
        avatar: "aman.jpg",
        role: "3D Printing & Hardware Designer",
      },
    ],
    link: "https://careerplus.in",
    progress: 85,
    accordion: [
      {
        title: "Technical Details",
        content:
          "CareerPlus integrates VR-based immersive simulations, 5-axis skill mapping, and adaptive AI to personalize learning and diagnostics. The platform uses Amazon Web Services for backend support and hosts a 360° conversational AI called Kaushal AI. Evaluations are real-time and bias-assessed using ethical training scenarios, with each module mapped to NSQF standards.",
      },
      {
        title: "Impact",
        content:
          "1. Deployment tested with over 20,000 students at Lovely Professional University.\n2. Boosted skill development rate and job readiness by over 60%.\n3. Reduced dropouts due to enhanced engagement through VR.\n4. Adopted by Punjab Government; covered by national media.\n5. Increased placement rates by 47%.",
      },
      {
        title: "Achievements",
        content:
          "Selected for partnership with Skill India. Pilot success led to expansion talks across North Indian universities. Scheduled for nationwide rollout in 2025.",
      },
    ],
  },
  {
    id: 4,
    priority: 10,
    featured: true,
    title: "Classing",
    tagline: "Engagement-First Multi-Sensory Learning Companion",
    description:
      "Classing is a real-time engagement-first multi-sensory assistive learning companion for K-12 students across India’s rural and infrastructure-limited schools. It combines spaced repetition, visual simulations, Socratic questioning, and multilingual content generation to enhance STEM learning outcomes—especially for students with disabilities, poor internet access, or learning differences.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756927461/clever-fab-proj_kbnckk.png",
    video: "https://youtu.be/classing_demo_video",
    technologies: [
      { name: "Embedded Systems", icon: "developer_board" },
      { name: "Edge Computing", icon: "dns" },
      { name: "Multilingual NLP", icon: "translate" },
      { name: "Gamified Learning", icon: "sports_esports" },
      { name: "LLM Offline Content Generation", icon: "generating_tokens" },
    ],
    status: "ongoing",
    year: "2024",
    collaborators: [
      {
        name: "Yashaswee Kesharwani",
        avatar: "bhanu_mahesh.jpg",
        role: "Full Stack Developer",
      },
      {
        name: "Smita Rani Satapathy",
        avatar: "manasa.jpg",
        role: "Frontend Developer",
      },
      {
        name: "Ashmin Bhaumik",
        avatar: "manish_kumar.jpg",
        role: "Backend Developer",
      },
      { name: "Badal Gupta", avatar: "aman.jpg", role: "AI/ML Developer" },
    ],
    link: "https://classing.in",
    progress: 75,
    accordion: [
      {
        title: "Technical Details",
        content:
          "Classing uses a proprietary edge device called Classi to deliver offline-first interactive STEM content. The platform supports VAKT multi-sensory learning, spaced repetition, and NLP-driven doubt collection in multiple Indian languages. Engagement is tracked through visual attention monitoring and nudges, while content is generated using local LLMs for reliability in low-connectivity areas.",
      },
      {
        title: "Impact",
        content:
          "1. Increased STEM concept retention and accuracy by 56%.\n2. Boosted attention span by 25 percentage points using real-time nudges.\n3. 38% reduction in response times with Socratic Questioning.\n4. 53% increase in student engagement via gamified simulations.\n5. 330% improvement in standardized test scores due to LLM-backed feedback and spaced repetition.",
      },
      {
        title: "Achievements",
        content:
          "Pilot deployed with 200+ students; real-world A/B testing validated model effectiveness. Poster presented at multiple national-level EdTech summits. Discovery call campaign launched via classing.in.",
      },
    ],
  },
];

export const FEATURED_PROJECTS: Project[] = [
  {
    id: 1,
    priority: 20,
    featured: true,
    title: "Innoseum",
    tagline: "The Museum of Innovation at LPU",
    description:
      "Innoseum is the Museum of Innovation in Lovely Professional University, setup by Department of Student Research and Project under the 2025's flagship EDU Revolution initiative. It showcases student-led innovations across various moment classes, highlighting practical solutions and technological advancements while promoting creativity, research, and hands-on learning among students. The platform features achievements, projects, teams, mentors, and moments that demonstrate the university's commitment to fostering innovation and entrepreneurship.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756923412/clever-fab-b_rbx8bo.png",
    video: "https://youtu.be/innoseum-demo",
    technologies: [
      { name: "Next.js", icon: "nextjs" },
      { name: "React", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Vercel", icon: "vercel" },
      { name: "Cloudinary", icon: "cloudinary" },
      { name: "Responsive Design", icon: "responsive" },
      { name: "Modern UI/UX", icon: "design" },
    ],
    status: "published",
    year: "2025",
    collaborators: [
      {
        name: "Yashaswee Kesharwani",
        avatar: "yashaswee.jpg",
        role: "Full Stack Developer & Creator",
      },
    ],
    link: "https://innoseum.vercel.app/",
    progress: 100,
    accordion: [
      {
        title: "Project Overview",
        content:
          "Innoseum serves as a comprehensive digital museum showcasing the innovative achievements of Lovely Professional University students. The platform features multiple sections including achievements (1.1CR+ package offers, international competitions), featured projects (HexDoc, Lifefly Medical Drone, Classing, Flying Farmer, Pinaka, Robotic Arm), top teams (Risc, Innovertex, Stellar Six, Kaizel Industries), and mentor profiles. It's designed to inspire current and prospective students while highlighting the university's commitment to innovation and research.",
      },
      {
        title: "Key Features & Sections",
        content:
          "• Achievement Showcase: 1.1CR+ package offers, ISIE GoKarting Champion, TechnoXian World Robotic Champion, SIH National Winner\n• Featured Projects: HexDoc (Disaster Response), Lifefly Medical Drone (Remote Healthcare), Classing (Science Education), Flying Farmer (Precision Farming), Pinaka (Model Rocketry), Robotic Arm (Industrial Automation)\n• Team Profiles: Risc, Innovertex, Stellar Six, Kaizel Industries, Reddix, Pinaka, Sky Guard, SciDivine\n• Top Hackers: Betireddy Naga Vamsi Reddy, Bhanu Mahesh, Tanishq Upmanu, Yashaswee Kesharwani\n• Mentor Network: Mr. Ruhul Amin Choudhary, Dr. Mandeep Singh Saini\n• Statistics Dashboard: 1.1CR+ Package, 2CR+ Project Funding, 5+ International & National Awards, 10+ Advanced Projects",
      },
      {
        title: "Impact & Achievements",
        content:
          "Innoseum has successfully created a centralized platform for showcasing student innovations and achievements at LPU. The platform highlights remarkable accomplishments including 1.1CR+ package offers, international robotic championships, national hackathon victories, and significant project funding. It serves as an inspiration for current students and a recruitment tool for potential employers, demonstrating the university's commitment to fostering innovation, research, and practical learning. The platform is part of the 2025 EDU Revolution initiative and has become a key component of the Department of Student Research and Project's outreach efforts.",
      },
    ],
  },
  {
    id: 2,
    priority: 15,
    featured: true,
    title: "CleverFAB",
    tagline: "AI Agent for Your Landing Page",
    description:
      "CleverFAB is a modern, feature-rich AI chatbot component for React applications that transforms your landing page into an interactive conversation hub. Built with React 19, TypeScript, and Google's Gemini AI, it provides a complete solution for integrating conversational AI into web applications with voice input, text-to-speech, file upload, and seamless AI interactions.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756923412/clever-fab-b_rbx8bo.png",
    video: "https://youtu.be/clever-fab-demo",
    technologies: [
      { name: "React 19", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Google Gemini AI", icon: "google" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Zustand", icon: "javascript" },
      { name: "Voice Input/Output", icon: "microphone" },
      { name: "File Upload", icon: "upload" },
      { name: "Markdown Rendering", icon: "markdown" },
    ],
    status: "published",
    year: "2024",
    collaborators: [
      {
        name: "Yashaswee Kesharwani",
        avatar: "yashaswee.jpg",
        role: "Full Stack Developer & Creator",
      },
    ],
    link: "https://www.npmjs.com/package/clever-fab",
    progress: 100,
    accordion: [
      {
        title: "Technical Details",
        content:
          "CleverFAB is built with React 19 and TypeScript, featuring Google's Gemini 2.0 Flash model for AI conversations. It includes voice input/output capabilities, file upload support, rich markdown rendering with code highlighting, conversation history with local storage, and real-time analytics. The component is fully responsive with mobile-first design, supports dark/light themes, and includes keyboard shortcuts and accessibility features.",
      },
      {
        title: "Key Features",
        content:
          "• AI-Powered Conversations with Google Gemini 2.0 Flash\n• Voice Input & Output (Speech-to-text and text-to-speech)\n• File Upload Support for images, documents, and multimedia\n• Rich Markdown Rendering with code highlighting\n• Conversation History with persistent local storage\n• Real-time Analytics and usage tracking\n• Responsive Design with mobile-first approach\n• Modern UI with Tailwind CSS and theme support\n• Keyboard Shortcuts (Cmd/Ctrl+C to toggle, Escape to close)\n• WCAG compliant accessibility features",
      },
      {
        title: "Impact & Achievements",
        content:
          "CleverFAB has been published as an npm package and is designed to help businesses transform their landing pages into interactive conversation hubs. The component reduces the time from impression to product conversation to 30 seconds or less. It's particularly useful for e-commerce landing pages, SaaS product demos, and portfolio websites, providing a complete solution for integrating conversational AI into web applications.",
      },
    ],
  },
  {
    id: 3,
    priority: 10,
    featured: false,
    title: "CareerPlus",
    tagline: "Right Careers in Right Way",
    description:
      "CareerPlus is an adaptive career GPS combining real-time analytics, VR simulations, and AI-driven diagnostics to guide India’s youth into the right careers in the right ways. It features 360° career assistants, bias-aware evaluations, and NSQF-mapped skill ontologies, reimagining employability through immersive learning and data intelligence.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756923412/clever-fab-b_rbx8bo.png",
    video: "https://youtu.be/promo_video_link",
    technologies: [
      { name: "VR Simulations", icon: "view_in_ar" },
      { name: "AI/ML Diagnostics", icon: "psychology" },
      { name: "Web Development", icon: "language" },
      { name: "Real-time Analytics", icon: "analytics" },
      { name: "Skill Ontology Mapping", icon: "hub" },
    ],
    status: "ongoing",
    year: "2025",
    collaborators: [
      {
        name: "Yashaswee Kesharwani",
        avatar: "bhanu_mahesh.jpg",
        role: "Full Stack Developer",
      },
      {
        name: "Smita Rani Satapathy",
        avatar: "manasa.jpg",
        role: "Frontend Developer",
      },
      {
        name: "Ashmin Bhaumik",
        avatar: "manish_kumar.jpg",
        role: "Backend Developer",
      },
      { name: "Badal Gupta", avatar: "aman.jpg", role: "AI/ML Developer" },
      { name: "Nandini Tak", avatar: "aman.jpg", role: "Frontend Developer" },
      {
        name: "Prathamesh Patel",
        avatar: "aman.jpg",
        role: "3D Printing & Hardware Designer",
      },
    ],
    link: "https://careerplus.in",
    progress: 85,
    accordion: [
      {
        title: "Technical Details",
        content:
          "CareerPlus integrates VR-based immersive simulations, 5-axis skill mapping, and adaptive AI to personalize learning and diagnostics. The platform uses Amazon Web Services for backend support and hosts a 360° conversational AI called Kaushal AI. Evaluations are real-time and bias-assessed using ethical training scenarios, with each module mapped to NSQF standards.",
      },
      {
        title: "Impact",
        content:
          "1. Deployment tested with over 20,000 students at Lovely Professional University.\n2. Boosted skill development rate and job readiness by over 60%.\n3. Reduced dropouts due to enhanced engagement through VR.\n4. Adopted by Punjab Government; covered by national media.\n5. Increased placement rates by 47%.",
      },
      {
        title: "Achievements",
        content:
          "Selected for partnership with Skill India. Pilot success led to expansion talks across North Indian universities. Scheduled for nationwide rollout in 2025.",
      },
    ],
  },
  {
    id: 4,
    priority: 10,
    featured: false,
    title: "Classing",
    tagline: "Engagement-First Multi-Sensory Learning Companion",
    description:
      "Classing is a real-time engagement-first multi-sensory assistive learning companion for K-12 students across India’s rural and infrastructure-limited schools. It combines spaced repetition, visual simulations, Socratic questioning, and multilingual content generation to enhance STEM learning outcomes—especially for students with disabilities, poor internet access, or learning differences.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756923412/clever-fab-b_rbx8bo.png",
    video: "https://youtu.be/classing_demo_video",
    technologies: [
      { name: "Embedded Systems", icon: "developer_board" },
      { name: "Edge Computing", icon: "dns" },
      { name: "Multilingual NLP", icon: "translate" },
      { name: "Gamified Learning", icon: "sports_esports" },
      { name: "LLM Offline Content Generation", icon: "generating_tokens" },
    ],
    status: "ongoing",
    year: "2024",
    collaborators: [
      {
        name: "Yashaswee Kesharwani",
        avatar: "bhanu_mahesh.jpg",
        role: "Full Stack Developer",
      },
      {
        name: "Smita Rani Satapathy",
        avatar: "manasa.jpg",
        role: "Frontend Developer",
      },
      {
        name: "Ashmin Bhaumik",
        avatar: "manish_kumar.jpg",
        role: "Backend Developer",
      },
      { name: "Badal Gupta", avatar: "aman.jpg", role: "AI/ML Developer" },
    ],
    link: "https://classing.in",
    progress: 75,
    accordion: [
      {
        title: "Technical Details",
        content:
          "Classing uses a proprietary edge device called Classi to deliver offline-first interactive STEM content. The platform supports VAKT multi-sensory learning, spaced repetition, and NLP-driven doubt collection in multiple Indian languages. Engagement is tracked through visual attention monitoring and nudges, while content is generated using local LLMs for reliability in low-connectivity areas.",
      },
      {
        title: "Impact",
        content:
          "1. Increased STEM concept retention and accuracy by 56%.\n2. Boosted attention span by 25 percentage points using real-time nudges.\n3. 38% reduction in response times with Socratic Questioning.\n4. 53% increase in student engagement via gamified simulations.\n5. 330% improvement in standardized test scores due to LLM-backed feedback and spaced repetition.",
      },
      {
        title: "Achievements",
        content:
          "Pilot deployed with 200+ students; real-world A/B testing validated model effectiveness. Poster presented at multiple national-level EdTech summits. Discovery call campaign launched via classing.in.",
      },
    ],
  },
];
export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tagline: string;
  video: string;
  url?: string;
  priority: number;
  featured: boolean;
  year: string;
  collaborators: {
    name: string;
    avatar: string;
    role: string;
  }[];
  technologies?: {
    name: string;
    icon: string;
  }[];
  status?: string;
  link?: string;
  progress?: number;
  accordion?: {
    title: string;
    content: string;
  }[];
}
