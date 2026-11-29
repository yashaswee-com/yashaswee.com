import { EducationItem } from "@/types";

export type { EducationItem };

export const EDUCATION: EducationItem[] = [
  {
    id: "education-1",
    public: true,
    featured: true,
    priority: 1,
    title: "Bachelors of Technology in Computer Science and Engineering",
    description:
      "Completed undergraduate studies with coursework in Probability and Statistics, Predictive Analytics, Data Management, and Generative Artificial Intelligence.",
    organization: "Lovely Professional University",
    icon: "lovely-professional-university_qo3y9i",
    duration: "Aug 2022 – Jul 2026",
  },
  {
    id: "education-2",
    public: true,
    featured: true,
    priority: 2,
    title: "Bachelors of Sciences in Data Science",
    description:
      "Completing undergraduate studies in Data Science with a focus on data analysis, machine learning, and statistical modeling.",
    organization: "Indian Institute of Technology, Madras",
    icon: "iitm_w6praa",
    duration: "Aug 2022 – Jul 2026",
  },
  {
    id: "education-3",
    public: true,
    featured: true,
    priority: 3,
    title: "Intermediate, Non-Medical, Computer Science (I.S.C)",
    description:
      "Completed senior secondary education in the science stream with a focus on Computer Science.",
    organization: "Saint John's Academy, Prayagraj",
    icon: "saint-john_s-academy_b9nvs4",
    duration: "Aug 2021",
  },
  {
    id: "education-4",
    public: true,
    featured: true,
    priority: 4,
    title: "Matriculation (I.C.S.E)",
    description:
      "Completed secondary school education with a comprehensive academic foundation.",
    organization: "Saint John's Academy, Prayagraj",
    icon: "saint-john_s-academy_b9nvs4",
    duration: "Aug 2019",
  },
];
