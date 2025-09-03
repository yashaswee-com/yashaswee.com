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
    "Download my resume to learn more about my experience and skills",
  buttonText: "Download Resume",
  buttonUrl:
    "https://drive.google.com/drive/folders/1an6MOTzWrWadL2qJhm_nP0yBu7q-O16W?usp=sharing",
  items: ["Experience", "Projects", "Achievements", "Skills", "Education"],
  buttonIcon: <FaDownload className="size-4" />,
};
