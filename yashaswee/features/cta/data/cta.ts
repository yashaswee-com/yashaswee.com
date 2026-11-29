import { CtaProps } from "@/types";

export type { CtaProps };

export const CTA: Omit<CtaProps, "buttonIcon"> = {
  title: "Download Resume",
  description:
    "Download my resume to learn more about my experience and skills",
  buttonText: "Download Resume",
  buttonUrl: "/Yashaswee_Kesharwani_CV.pdf",
  items: ["Experience", "Projects", "Achievements", "Skills", "Education"],
};
