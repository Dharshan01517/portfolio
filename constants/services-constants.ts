import { type Service } from "@/types/portfolio-types";

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Programming",
    description:
      "Developing a strong programming foundation through C, C++, Java and Python.",
    icon: "/assets/logos/javascript.svg",
    bullets: ["C and C++ fundamentals", "Java programming", "Python programming"],
  },
  {
    id: 2,
    title: "Data & Databases",
    description:
      "Learning to organize, query and work with data using core data structures and SQL.",
    icon: "/assets/logos/react.svg",
    bullets: ["Data Structures", "SQL", "Problem-solving"],
  },
  {
    id: 3,
    title: "Artificial Intelligence",
    description:
      "Exploring Artificial Intelligence and Machine Learning through academic learning and projects.",
    icon: "/assets/logos/tailwindcss.svg",
    bullets: ["Machine Learning concepts", "AI foundations", "Academic projects"],
  },
];
