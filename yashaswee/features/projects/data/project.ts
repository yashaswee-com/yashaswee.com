import { Project } from "@/types";
import { ProjectStatus } from "@/lib/enums";
import { baseURL } from "@/lib/config";

export const PROJECTS: Project[] = [
  {
    id: "project-1",
    public: true,
    priority: 6,
    featured: true,
    title: "Innoseum",
    tagline: "The Museum of Innovation at LPU",
    description:
      "Innoseum is the Museum of Innovation in Lovely Professional University, setup by Department of Student Research and Project under the 2025's flagship EDU Revolution initiative. It showcases student-led innovations across various moment classes, highlighting practical solutions and technological advancements while promoting creativity, research, and hands-on learning among students. The platform features achievements, projects, teams, mentors, and moments that demonstrate the university's commitment to fostering innovation and entrepreneurship.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1757399503/innoseum2_oc3yoq.png",
    type: "video",
    assetUrl: "https://www.youtube.com/embed/9bZkp7q19f0",
    thumbnailUrl:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1757399503/innoseum2_oc3yoq.png",
    icon: "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170538/innoseum_j6vszb.png",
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
    components: [
      {
        name: "Next.js",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/nextjs_icon.png",
        title: "React Framework",
        description:
          "Full-stack React framework for building modern web applications with server-side rendering and static site generation.",
      },
      {
        name: "TypeScript",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/typescript_icon.png",
        title: "Type Safety",
        description:
          "Strongly typed JavaScript that enhances developer experience and reduces runtime errors.",
      },
      {
        name: "Cloudinary",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/cloudinary_icon.png",
        title: "Media Management",
        description:
          "Cloud-based image and video management platform for optimized media delivery.",
      },
      {
        name: "Vercel",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/vercel_icon.png",
        title: "Deployment Platform",
        description:
          "Global edge network for deploying and scaling modern web applications.",
      },
    ],
    status: ProjectStatus.Live,
    year: "2025",
    collaborators: [
      {
        name: "Yashaswee Kesharwani",
        avatar: "yashaswee.jpg",
        role: "Full Stack Developer & Creator",
      },
    ],
    url: "https://innoseum.vercel.app/",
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
    id: "project-2",
    public: true,
    priority: 5,
    featured: true,
    title: "CleverFAB",
    tagline: "AI Agent for Your Landing Page",
    description:
      "CleverFAB is a modern, feature-rich AI chatbot component for React applications that transforms your landing page into an interactive conversation hub. Built with React 19, TypeScript, and Google's Gemini AI, it provides a complete solution for integrating conversational AI into web applications with voice input, text-to-speech, file upload, and seamless AI interactions.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756927461/clever-fab-proj_kbnckk.png",
    type: "video",
    assetUrl: "https://www.youtube.com/embed/9bZkp7q19f0",
    thumbnailUrl:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756927461/clever-fab-proj_kbnckk.png",
    icon: "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170535/clever-fab_fz4mkw.png",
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
    components: [
      {
        name: "Google Gemini AI",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/gemini_ai_icon.png",
        title: "AI Language Model",
        description:
          "Advanced AI model for natural language processing and conversational intelligence.",
      },
      {
        name: "React 19",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/react_icon.png",
        title: "Frontend Framework",
        description:
          "Latest React framework with enhanced performance and developer experience.",
      },
      {
        name: "Voice Processing",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/voice_icon.png",
        title: "Speech Technology",
        description:
          "Real-time speech-to-text and text-to-speech capabilities for voice interactions.",
      },
      {
        name: "File Upload System",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/upload_icon.png",
        title: "Media Handling",
        description:
          "Secure file upload and processing system for images, documents, and multimedia.",
      },
    ],
    status: ProjectStatus.Live,
    year: "2024",
    collaborators: [
      {
        name: "Yashaswee Kesharwani",
        avatar: "yashaswee.jpg",
        role: "Full Stack Developer & Creator",
      },
    ],
    url: "https://www.npmjs.com/package/clever-fab",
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
    id: "project-3",
    public: true,
    priority: 4,
    featured: true,
    title: "CareerPlus",
    tagline: "Right Careers in Right Way",
    description:
      "CareerPlus is an adaptive career GPS combining real-time analytics, VR simulations, and AI-driven diagnostics to guide India's youth into the right careers in the right ways. It features 360° career assistants, bias-aware evaluations, and NSQF-mapped skill ontologies, reimagining employability through immersive learning and data intelligence.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756927461/clever-fab-proj_kbnckk.png",
    type: "video",
    assetUrl: "https://www.youtube.com/embed/run5Qcp6jAI",
    thumbnailUrl:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756927461/clever-fab-proj_kbnckk.png",
    icon: "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170535/careerplus_i8bnew.png",
    video: "https://youtu.be/promo_video_link",
    technologies: [
      { name: "VR Simulations", icon: "view_in_ar" },
      { name: "AI/ML Diagnostics", icon: "psychology" },
      { name: "Web Development", icon: "language" },
      { name: "Real-time Analytics", icon: "analytics" },
      { name: "Skill Ontology Mapping", icon: "hub" },
    ],
    components: [
      {
        name: "VR Technology",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/vr_icon.png",
        title: "Immersive Simulations",
        description:
          "Virtual reality simulations for hands-on career exploration and skill assessment.",
      },
      {
        name: "AI/ML Engine",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/ai_ml_icon.png",
        title: "Intelligent Diagnostics",
        description:
          "Machine learning algorithms for personalized career recommendations and skill analysis.",
      },
      {
        name: "Real-time Analytics",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/analytics_icon.png",
        title: "Data Intelligence",
        description:
          "Live analytics dashboard for tracking progress and performance metrics.",
      },
      {
        name: "NSQF Mapping",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/skill_ontology_icon.png",
        title: "Skill Framework",
        description:
          "National Skills Qualification Framework integration for standardized skill assessment.",
      },
    ],
    status: "Development",
    userCount: "20K+",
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
    url: "https://careerplus.in",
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
    id: "project-4",
    public: true,
    priority: 3,
    featured: true,
    title: "Classing",
    tagline: "Engagement-First Multi-Sensory Learning Companion",
    description:
      "Classing is a real-time engagement-first multi-sensory assistive learning companion for K-12 students across India's rural and infrastructure-limited schools. It combines spaced repetition, visual simulations, Socratic questioning, and multilingual content generation to enhance STEM learning outcomes—especially for students with disabilities, poor internet access, or learning differences.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1757700669/classing-project_qr5lrr.png",
    type: "video",
    assetUrl: "https://www.youtube.com/embed/9bZkp7q19f0",
    thumbnailUrl:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756927461/clever-fab-proj_kbnckk.png",
    icon: "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170537/classing_qt41n0.png",
    video: "https://youtu.be/classing_demo_video",
    technologies: [
      { name: "Embedded Systems", icon: "developer_board" },
      { name: "Edge Computing", icon: "dns" },
      { name: "Multilingual NLP", icon: "translate" },
      { name: "Gamified Learning", icon: "sports_esports" },
      { name: "LLM Offline Content Generation", icon: "generating_tokens" },
    ],
    components: [
      {
        name: "Classi Device",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/embedded_device_icon.png",
        title: "Edge Computing Device",
        description:
          "Proprietary offline-first device for delivering interactive STEM content in low-connectivity areas.",
      },
      {
        name: "Multilingual NLP",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/nlp_icon.png",
        title: "Language Processing",
        description:
          "Natural language processing engine supporting multiple Indian languages for localized learning.",
      },
      {
        name: "VAKT Learning",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/multisensory_icon.png",
        title: "Multi-Sensory System",
        description:
          "Visual, Auditory, Kinesthetic, and Tactile learning approach for enhanced engagement.",
      },
      {
        name: "Local LLM",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/local_llm_icon.png",
        title: "Offline AI",
        description:
          "Local large language model for generating educational content without internet dependency.",
      },
    ],
    status: "Development",
    userCount: "200+",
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
    url: "https://classing.in",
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
  {
    id: "project-canvasly",
    public: true,
    priority: 1,
    featured: true,
    title: "Canvasly",
    tagline: "Open-Source Graphic Design Editor",
    description:
      "Canvasly is an open-source alternative to Canva, providing a comprehensive graphic design editor with intuitive templates, advanced text tools, shape manipulation, drawing capabilities, and AI-powered features. Built with modern web technologies, it offers real-time collaboration, seamless export options, and a robust template system for creating professional designs.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1757379748/canvasly_vnn5vk.png",
    icon: "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/canvasly_vjmlu4.png",
    video: "https://youtu.be/canvasly-demo",
    technologies: [
      { name: "Next.js", icon: "nextjs" },
      { name: "React", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Hono.js", icon: "api" },
      { name: "PostgreSQL", icon: "database" },
      { name: "DrizzleORM", icon: "database" },
      { name: "Stripe", icon: "payment" },
      { name: "Replicate AI", icon: "psychology" },
      { name: "Next-Auth v5", icon: "security" },
    ],
    components: [
      {
        name: "Design Editor",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/design_editor_icon.png",
        title: "Canvas Engine",
        description:
          "Advanced graphic design editor with text tools, shapes, drawing capabilities, and real-time editing.",
      },
      {
        name: "Replicate AI",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/replicate_ai_icon.png",
        title: "AI Integration",
        description:
          "AI-powered image generation and background removal using Replicate's machine learning models.",
      },
      {
        name: "Real-time Collaboration",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/collaboration_icon.png",
        title: "Team Features",
        description:
          "Live collaboration system allowing multiple users to work on designs simultaneously.",
      },
      {
        name: "Payment System",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/stripe_icon.png",
        title: "Monetization",
        description:
          "Stripe-powered subscription and payment system for premium features and templates.",
      },
    ],
    status: ProjectStatus.Live,
    year: "2025",
    collaborators: [
      {
        name: "Yashaswee Kesharwani",
        avatar: "yashaswee.jpg",
        role: "Full Stack Developer & Creator",
      },
    ],
    url: "https://canvasly.classing.in/",
    progress: 80,
    accordion: [
      {
        title: "Technical Details",
        content:
          "Canvasly is built with Next.js 14 and features a comprehensive graphic design editor with real-time collaboration capabilities. The backend uses Hono.js for API development, PostgreSQL with NeonDB for data persistence, and DrizzleORM for database management. The platform integrates Replicate AI for image generation and background removal, Stripe for payment processing, and Next-Auth v5 for secure authentication. The frontend uses TailwindCSS and Shadcn UI for a modern, responsive interface.",
      },
      {
        title: "Key Features",
        content:
          "Building a graphic design editor with intuitive templates system, text tool enhancements including fonts, styles, and alignment, shape manipulation and customization, drawing with freehand tools, undo and redo history management, real-time autosave, authentication with Next-Auth v5, AI image generation using Replicate, AI background removal using Replicate, payments and subscriptions using Stripe, exporting projects as PNG, SVG, JPG and JSON, framework Next.js, API using Hono.js, Postgres using NeonDB, ORM using DrizzleORM, UI with TailwindCSS and Shadcn UI.",
      },
      {
        title: "Impact & Achievements",
        content:
          "Canvasly aims to democratize graphic design by providing a free, open-source alternative to proprietary design tools. The platform focuses on accessibility, performance, and user experience while maintaining the flexibility and power needed for professional design work. By leveraging modern web technologies and AI integration, Canvasly provides a comprehensive solution for designers, marketers, and content creators who need powerful design tools without vendor lock-in.",
      },
    ],
  },
  {
    id: "project-circles",
    public: true,
    priority: 2,
    featured: true,
    title: "Circles",
    tagline: "Open-Source Team Communication Platform",
    description:
      "Circles is an open-source alternative to Slack, providing real-time team communication with advanced features including message reactions, threading, editing, role-based access control, and seamless workspace management. Built with Next.js 14 and modern web technologies, it offers a complete solution for team collaboration and communication.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1757397770/circles_eosilo.png",
    icon: "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/circles_lrcbdv.png",
    video: "https://youtu.be/circles-demo",
    technologies: [
      { name: "Next.js 14", icon: "nextjs" },
      { name: "React", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Shadcn UI", icon: "design" },
      { name: "Next-Auth v5", icon: "security" },
      { name: "Real-time Communication", icon: "chat" },
      { name: "Vercel", icon: "vercel" },
    ],
    status: ProjectStatus.Live,
    year: "2025",
    collaborators: [
      {
        name: "Yashaswee Kesharwani",
        avatar: "yashaswee.jpg",
        role: "Full Stack Developer & Creator",
      },
    ],
    url: "https://circles.classing.in/",
    progress: 70,
    accordion: [
      {
        title: "Technical Details",
        content:
          "Circles is built with Next.js 14 and features real-time communication capabilities using WebSockets. The platform includes comprehensive team management features with role-based access control, workspace creation, channel management, and direct messaging. Authentication is handled through Next-Auth v5, and the UI is built with Shadcn UI and Tailwind CSS for a modern, responsive experience. The application is deployed on Vercel for optimal performance and scalability.",
      },
      {
        title: "Key Features",
        content:
          "Real time communication, reactions to messages, threads and replies system, editing messages, deleting messages, role based access control, image attachments, authentication with Next auth v5, channel creation, workspace creation, invite system and invite codes, direct messaging, user profiles, framework Next.js 14, deployment on Vercel, Shadcn UI and Tailwind CSS.",
      },
      {
        title: "Impact & Achievements",
        content:
          "Circles aims to provide teams with a powerful, open-source communication platform that offers all the essential features of modern team collaboration tools. By being open-source, it gives organizations full control over their communication infrastructure while maintaining the familiar interface and functionality that teams expect. The platform focuses on performance, security, and user experience to create a seamless communication experience for teams of all sizes.",
      },
    ],
  },
  {
    id: "project-folio",
    public: true,
    priority: 7,
    featured: true,
    title: "Folio",
    tagline: "Modern Portfolio Website",
    description:
      "A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS. Features include smooth animations, dark/light mode, responsive design, and optimized performance. Showcases projects, achievements, and professional experience with a clean, modern interface.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1757364669/folio_g3mvgn.png",
    icon: "https://res.cloudinary.com/dmkku8emk/image/upload/v1757167310/folio_h92nh5.png",
    video: "https://youtu.be/folio-demo",
    technologies: [
      { name: "Next.js", icon: "nextjs" },
      { name: "React", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Framer Motion", icon: "animation" },
      { name: "Responsive Design", icon: "responsive" },
      { name: "Modern UI/UX", icon: "design" },
      { name: "Performance Optimized", icon: "speed" },
    ],
    components: [
      {
        name: "Next.js Framework",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/nextjs_icon.png",
        title: "React Framework",
        description:
          "Full-stack React framework with server-side rendering and static site generation for optimal performance.",
      },
      {
        name: "Framer Motion",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/framer_motion_icon.png",
        title: "Animation Library",
        description:
          "Advanced animation library for creating smooth, performant animations and transitions.",
      },
      {
        name: "Responsive Design",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/responsive_icon.png",
        title: "Mobile-First Design",
        description:
          "Mobile-first responsive design approach ensuring optimal experience across all devices.",
      },
      {
        name: "Performance Optimization",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/performance_icon.png",
        title: "Speed & SEO",
        description:
          "Optimized performance with image optimization, lazy loading, and SEO best practices.",
      },
    ],
    status: ProjectStatus.Live,
    year: "2025",
    collaborators: [
      {
        name: "Yashaswee Kesharwani",
        avatar: "yashaswee.jpg",
        role: "Full Stack Developer & Designer",
      },
    ],
    url: baseURL,
    progress: 100,
    accordion: [
      {
        title: "Project Overview",
        content:
          "Folio is a modern, responsive portfolio website designed to showcase professional achievements, projects, and skills. Built with Next.js 14 and TypeScript, it features smooth animations, dark/light mode toggle, responsive design, and optimized performance. The website includes sections for hero, about, projects, achievements, timeline, testimonials, and contact information.",
      },
      {
        title: "Key Features",
        content:
          "• Responsive Design with mobile-first approach\n• Dark/Light Mode toggle with smooth transitions\n• Smooth animations using Framer Motion\n• Optimized performance with Next.js 14\n• TypeScript for type safety\n• Tailwind CSS for styling\n• SEO optimized with metadata\n• Contact form with email integration\n• Project showcase with detailed descriptions\n• Achievement timeline and statistics",
      },
      {
        title: "Technical Implementation",
        content:
          "The website is built using Next.js 14 with App Router, TypeScript for type safety, and Tailwind CSS for styling. It includes custom components for animations, responsive design, and interactive elements. The site is optimized for performance with image optimization, lazy loading, and efficient rendering. It also includes proper SEO meta tags and structured data for better search engine visibility.",
      },
    ],
  },
  {
    id: "recompose",
    public: true,
    priority: 0,
    featured: true,
    title: "Recompose",
    tagline: "Recompose is a better Leetcode for Web Development",
    description:
      "A leetcode style practice platform for web development. Learn, Attempt, Commit and get instant comprehensive feedback.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1761475522/re-compose_umrdt2.png",
    icon: "https://res.cloudinary.com/dmkku8emk/image/upload/v1761480327/re-compose-logo-2_y0o79o.png",
    video: "https://youtu.be/recompose-demo",
    technologies: [
      { name: "Next.js", icon: "nextjs" },
      { name: "React", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Framer Motion", icon: "animation" },
    ],
    status: ProjectStatus.Live,
    year: "2025",
    collaborators: [
      {
        name: "Yashaswee Kesharwani",
        avatar: "yashaswee.jpg",
        role: "Full Stack Developer & Designer",
      },
    ],
    url: "https://recompose.sbs/",
  },
];

// Featured projects: Recompose, Canvasly, Circles, CleverFAB, then other featured projects
export const FEATURED_PROJECTS: Project[] = [
  {
    id: "recompose",
    public: true,
    priority: 0,
    featured: true,
    title: "Recompose",
    tagline: "Recompose is a better Leetcode for Web Development",
    description:
      "A leetcode style practice platform for web development. Learn, Attempt, Commit and get instant comprehensive feedback.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1761475522/re-compose_umrdt2.png",
    icon: "https://res.cloudinary.com/dmkku8emk/image/upload/v1761480327/re-compose-logo-2_y0o79o.png",
    video: "https://youtu.be/recompose-demo",
    technologies: [
      { name: "Next.js", icon: "nextjs" },
      { name: "React", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Framer Motion", icon: "animation" },
    ],
    components: [
      {
        name: "Next.js Framework",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/nextjs_icon.png",
        title: "React Framework",
        description:
          "Full-stack React framework with server-side rendering and static site generation for optimal performance.",
      },
      {
        name: "TypeScript",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/typescript_icon.png",
        title: "Type Safety",
        description:
          "Strongly typed JavaScript that enhances developer experience and reduces runtime errors.",
      },
    ],
    status: ProjectStatus.Live,
    year: "2025",
    collaborators: [
      {
        name: "Yashaswee Kesharwani",
        avatar: "yashaswee.jpg",
        role: "Full Stack Developer & Designer",
      },
    ],
    url: "https://recompose.sbs/",
    progress: 100,
    accordion: [
      {
        title: "Project Overview",
        content:
          "Recompose is a LeetCode-style practice platform specifically designed for web development challenges. It provides developers with a comprehensive learning environment where they can practice coding, commit solutions, and receive instant comprehensive feedback on their work. The platform focuses on real-world web development scenarios and modern technologies.",
      },
      {
        title: "Key Features",
        content:
          "• LeetCode-style problem structure for web development challenges\n• Interactive coding environment with live feedback\n• Git-based workflow integration (Learn, Attempt, Commit)\n• Comprehensive instant feedback on submissions\n• Modern tech stack: Next.js, React, TypeScript, Tailwind CSS, Framer Motion\n• Practice-focused learning platform\n• Responsive design for all devices\n• Real-time code execution and validation",
      },
      {
        title: "Impact & Achievements",
        content:
          "Recompose aims to transform how web developers practice and improve their skills by providing a dedicated platform for web development challenges. Unlike traditional algorithm-focused platforms, Recompose focuses on practical web development skills that developers use daily. The platform helps developers build better coding habits, improve their problem-solving skills, and gain confidence through structured practice and immediate feedback.",
      },
    ],
  },
  {
    id: "project-canvasly",
    public: true,
    priority: 2,
    featured: true,
    title: "Canvasly",
    tagline: "Open-Source Graphic Design Editor",
    description:
      "Canvasly is an open-source alternative to Canva, providing a comprehensive graphic design editor with intuitive templates, advanced text tools, shape manipulation, drawing capabilities, and AI-powered features. Built with modern web technologies, it offers real-time collaboration, seamless export options, and a robust template system for creating professional designs.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1757379748/canvasly_vnn5vk.png",
    icon: "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/canvasly_vjmlu4.png",
    video: "https://youtu.be/canvasly-demo",
    technologies: [
      { name: "Next.js", icon: "nextjs" },
      { name: "React", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Hono.js", icon: "api" },
      { name: "PostgreSQL", icon: "database" },
      { name: "DrizzleORM", icon: "database" },
      { name: "Stripe", icon: "payment" },
      { name: "Replicate AI", icon: "psychology" },
      { name: "Next-Auth v5", icon: "security" },
    ],
    components: [
      {
        name: "Design Editor",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/design_editor_icon.png",
        title: "Canvas Engine",
        description:
          "Advanced graphic design editor with text tools, shapes, drawing capabilities, and real-time editing.",
      },
      {
        name: "Replicate AI",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/replicate_ai_icon.png",
        title: "AI Integration",
        description:
          "AI-powered image generation and background removal using Replicate's machine learning models.",
      },
      {
        name: "Real-time Collaboration",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/collaboration_icon.png",
        title: "Team Features",
        description:
          "Live collaboration system allowing multiple users to work on designs simultaneously.",
      },
      {
        name: "Payment System",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/stripe_icon.png",
        title: "Monetization",
        description:
          "Stripe-powered subscription and payment system for premium features and templates.",
      },
    ],
    status: ProjectStatus.Live,
    year: "2025",
    collaborators: [
      {
        name: "Yashaswee Kesharwani",
        avatar: "yashaswee.jpg",
        role: "Full Stack Developer & Creator",
      },
    ],
    url: "https://canvasly.app",
    progress: 80,
    accordion: [
      {
        title: "Technical Details",
        content:
          "Canvasly is built with Next.js 14 and features a comprehensive graphic design editor with real-time collaboration capabilities. The backend uses Hono.js for API development, PostgreSQL with NeonDB for data persistence, and DrizzleORM for database management. The platform integrates Replicate AI for image generation and background removal, Stripe for payment processing, and Next-Auth v5 for secure authentication. The frontend uses TailwindCSS and Shadcn UI for a modern, responsive interface.",
      },
      {
        title: "Key Features",
        content:
          "Building a graphic design editor with intuitive templates system, text tool enhancements including fonts, styles, and alignment, shape manipulation and customization, drawing with freehand tools, undo and redo history management, real-time autosave, authentication with Next-Auth v5, AI image generation using Replicate, AI background removal using Replicate, payments and subscriptions using Stripe, exporting projects as PNG, SVG, JPG and JSON, framework Next.js, API using Hono.js, Postgres using NeonDB, ORM using DrizzleORM, UI with TailwindCSS and Shadcn UI.",
      },
      {
        title: "Impact & Achievements",
        content:
          "Canvasly aims to democratize graphic design by providing a free, open-source alternative to proprietary design tools. The platform focuses on accessibility, performance, and user experience while maintaining the flexibility and power needed for professional design work. By leveraging modern web technologies and AI integration, Canvasly provides a comprehensive solution for designers, marketers, and content creators who need powerful design tools without vendor lock-in.",
      },
    ],
  },
  {
    id: "project-circles",
    public: true,
    priority: 2,
    featured: true,
    title: "Circles",
    tagline: "Open-Source Team Communication Platform",
    description:
      "Circles is an open-source alternative to Slack, providing real-time team communication with advanced features including message reactions, threading, editing, role-based access control, and seamless workspace management. Built with Next.js 14 and modern web technologies, it offers a complete solution for team collaboration and communication.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1757397770/circles_eosilo.png",
    icon: "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/circles_lrcbdv.png",
    video: "https://youtu.be/circles-demo",
    technologies: [
      { name: "Next.js 14", icon: "nextjs" },
      { name: "React", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Shadcn UI", icon: "design" },
      { name: "Next-Auth v5", icon: "security" },
      { name: "Real-time Communication", icon: "chat" },
      { name: "Vercel", icon: "vercel" },
    ],
    status: ProjectStatus.Live,
    year: "2025",
    collaborators: [
      {
        name: "Yashaswee Kesharwani",
        avatar: "yashaswee.jpg",
        role: "Full Stack Developer & Creator",
      },
    ],
    url: "https://circles.app",
    progress: 70,
    accordion: [
      {
        title: "Technical Details",
        content:
          "Circles is built with Next.js 14 and features real-time communication capabilities using WebSockets. The platform includes comprehensive team management features with role-based access control, workspace creation, channel management, and direct messaging. Authentication is handled through Next-Auth v5, and the UI is built with Shadcn UI and Tailwind CSS for a modern, responsive experience. The application is deployed on Vercel for optimal performance and scalability.",
      },
      {
        title: "Key Features",
        content:
          "Real time communication, reactions to messages, threads and replies system, editing messages, deleting messages, role based access control, image attachments, authentication with Next auth v5, channel creation, workspace creation, invite system and invite codes, direct messaging, user profiles, framework Next.js 14, deployment on Vercel, Shadcn UI and Tailwind CSS.",
      },
      {
        title: "Impact & Achievements",
        content:
          "Circles aims to provide teams with a powerful, open-source communication platform that offers all the essential features of modern team collaboration tools. By being open-source, it gives organizations full control over their communication infrastructure while maintaining the familiar interface and functionality that teams expect. The platform focuses on performance, security, and user experience to create a seamless communication experience for teams of all sizes.",
      },
    ],
  },
  {
    id: "project-2",
    public: true,
    priority: 4,
    featured: true,
    title: "CleverFAB",
    tagline: "AI Agent for Your Landing Page",
    description:
      "CleverFAB is a modern, feature-rich AI chatbot component for React applications that transforms your landing page into an interactive conversation hub. Built with React 19, TypeScript, and Google's Gemini AI, it provides a complete solution for integrating conversational AI into web applications with voice input, text-to-speech, file upload, and seamless AI interactions.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756927461/clever-fab-proj_kbnckk.png",
    icon: "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170535/clever-fab_fz4mkw.png",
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
    components: [
      {
        name: "Google Gemini AI",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/gemini_ai_icon.png",
        title: "AI Language Model",
        description:
          "Advanced AI model for natural language processing and conversational intelligence.",
      },
      {
        name: "React 19",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/react_icon.png",
        title: "Frontend Framework",
        description:
          "Latest React framework with enhanced performance and developer experience.",
      },
      {
        name: "Voice Processing",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/voice_icon.png",
        title: "Speech Technology",
        description:
          "Real-time speech-to-text and text-to-speech capabilities for voice interactions.",
      },
      {
        name: "File Upload System",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/upload_icon.png",
        title: "Media Handling",
        description:
          "Secure file upload and processing system for images, documents, and multimedia.",
      },
    ],
    status: ProjectStatus.Live,
    year: "2024",
    collaborators: [
      {
        name: "Yashaswee Kesharwani",
        avatar: "yashaswee.jpg",
        role: "Full Stack Developer & Creator",
      },
    ],
    url: "https://www.npmjs.com/package/clever-fab",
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
    id: "project-1",
    public: true,
    priority: 5,
    featured: true,
    title: "Innoseum",
    tagline: "The Museum of Innovation at LPU",
    description:
      "Innoseum is the Museum of Innovation in Lovely Professional University, setup by Department of Student Research and Project under the 2025's flagship EDU Revolution initiative. It showcases student-led innovations across various moment classes, highlighting practical solutions and technological advancements while promoting creativity, research, and hands-on learning among students. The platform features achievements, projects, teams, mentors, and moments that demonstrate the university's commitment to fostering innovation and entrepreneurship.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1757399503/innoseum2_oc3yoq.png",
    icon: "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170538/innoseum_j6vszb.png",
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
    components: [
      {
        name: "Next.js",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/nextjs_icon.png",
        title: "React Framework",
        description:
          "Full-stack React framework for building modern web applications with server-side rendering and static site generation.",
      },
      {
        name: "TypeScript",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/typescript_icon.png",
        title: "Type Safety",
        description:
          "Strongly typed JavaScript that enhances developer experience and reduces runtime errors.",
      },
      {
        name: "Cloudinary",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/cloudinary_icon.png",
        title: "Media Management",
        description:
          "Cloud-based image and video management platform for optimized media delivery.",
      },
      {
        name: "Vercel",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/vercel_icon.png",
        title: "Deployment Platform",
        description:
          "Global edge network for deploying and scaling modern web applications.",
      },
    ],
    status: ProjectStatus.Live,
    year: "2025",
    collaborators: [
      {
        name: "Yashaswee Kesharwani",
        avatar: "yashaswee.jpg",
        role: "Full Stack Developer & Creator",
      },
    ],
    url: "https://innoseum.vercel.app/",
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
    id: "project-folio",
    public: true,
    priority: 6,
    featured: true,
    title: "Folio",
    tagline: "Modern Portfolio Website",
    description:
      "A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS. Features include smooth animations, dark/light mode, responsive design, and optimized performance. Showcases projects, achievements, and professional experience with a clean, modern interface.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1757364669/folio_g3mvgn.png",
    icon: "https://res.cloudinary.com/dmkku8emk/image/upload/v1757167310/folio_h92nh5.png",
    video: "https://youtu.be/folio-demo",
    technologies: [
      { name: "Next.js", icon: "nextjs" },
      { name: "React", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Framer Motion", icon: "animation" },
      { name: "Responsive Design", icon: "responsive" },
      { name: "Modern UI/UX", icon: "design" },
      { name: "Performance Optimized", icon: "speed" },
    ],
    components: [
      {
        name: "Next.js Framework",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/nextjs_icon.png",
        title: "React Framework",
        description:
          "Full-stack React framework with server-side rendering and static site generation for optimal performance.",
      },
      {
        name: "Framer Motion",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/framer_motion_icon.png",
        title: "Animation Library",
        description:
          "Advanced animation library for creating smooth, performant animations and transitions.",
      },
      {
        name: "Responsive Design",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/responsive_icon.png",
        title: "Mobile-First Design",
        description:
          "Mobile-first responsive design approach ensuring optimal experience across all devices.",
      },
      {
        name: "Performance Optimization",
        image:
          "https://res.cloudinary.com/dmkku8emk/image/upload/v1757170534/performance_icon.png",
        title: "Speed & SEO",
        description:
          "Optimized performance with image optimization, lazy loading, and SEO best practices.",
      },
    ],
    status: ProjectStatus.Live,
    year: "2025",
    collaborators: [
      {
        name: "Yashaswee Kesharwani",
        avatar: "yashaswee.jpg",
        role: "Full Stack Developer & Designer",
      },
    ],
    url: baseURL,
    progress: 100,
    accordion: [
      {
        title: "Project Overview",
        content:
          "Folio is a modern, responsive portfolio website designed to showcase professional achievements, projects, and skills. Built with Next.js 14 and TypeScript, it features smooth animations, dark/light mode toggle, responsive design, and optimized performance. The website includes sections for hero, about, projects, achievements, timeline, testimonials, and contact information.",
      },
      {
        title: "Key Features",
        content:
          "• Responsive Design with mobile-first approach\n• Dark/Light Mode toggle with smooth transitions\n• Smooth animations using Framer Motion\n• Optimized performance with Next.js 14\n• TypeScript for type safety\n• Tailwind CSS for styling\n• SEO optimized with metadata\n• Contact form with email integration\n• Project showcase with detailed descriptions\n• Achievement timeline and statistics",
      },
      {
        title: "Technical Implementation",
        content:
          "The website is built using Next.js 14 with App Router, TypeScript for type safety, and Tailwind CSS for styling. It includes custom components for animations, responsive design, and interactive elements. The site is optimized for performance with image optimization, lazy loading, and efficient rendering. It also includes proper SEO meta tags and structured data for better search engine visibility.",
      },
    ],
  },
];
