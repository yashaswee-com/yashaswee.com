import { FaDownload } from "react-icons/fa";

interface Cta4Props {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonUrl?: string;
  items?: string[];
  buttonIcon?: React.ReactNode;
}

export const CTA: Cta4Props = {
  title: "Download Resume",
  description:
    "Download my resume to learn more about my skills and experience.",
  buttonText: "Download Resume",
  buttonUrl: "https://ruhulamin.com/resume.pdf",
  items: ["Achievements", "Projects", "Patents", "Publications", "Outreach"],
  buttonIcon: <FaDownload className="size-4" />,
};
