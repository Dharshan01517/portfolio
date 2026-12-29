import { type Transition } from "motion/react";
import { type Project } from "@/types/portfolio-types";

export const MY_PROJECTS: Project[] = [
  {
    id: 1,
    title: "Banker's Algorithm Deadlock Simulator",
    category: "Operating Systems · C Programming",
    description:
      "An academic Operating Systems project that demonstrates deadlock avoidance using the Banker's Algorithm.",
    subDescription: [
      "Models processes and resource allocation in an operating-system environment.",
      "Uses the Banker's Algorithm to check whether a system state is safe.",
      "Demonstrates how safe sequences help avoid deadlock.",
      "Built as a C programming academic project.",
    ],
    href: "",
    logo: "",
    image: "",
    accent: "from-aqua/40 to-royal/10",
    tags: [
      { id: 1, name: "C", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "Operating Systems", path: "/assets/logos/react.svg" },
      { id: 3, name: "Algorithms", path: "/assets/logos/javascript.svg" },
    ],
  },
  {
    id: 2,
    title: "AI / Machine Learning Academic Project",
    category: "Artificial Intelligence · Machine Learning",
    description:
      "An academic project related to Artificial Intelligence and Machine Learning. The project title and implementation details will be added when confirmed.",
    subDescription: [
      "Academic work in the Artificial Intelligence and Machine Learning domain.",
      "Project title, dataset, tools and individual contribution are to be confirmed.",
    ],
    href: "",
    logo: "",
    image: "",
    accent: "from-royal/40 to-lavender/10",
    tags: [
      { id: 1, name: "Machine Learning", path: "/assets/logos/react.svg" },
      { id: 2, name: "Artificial Intelligence", path: "/assets/logos/javascript.svg" },
    ],
  },
];

export const TILT_SPRING: Transition = { stiffness: 200, damping: 18 };
export const TILT_RANGE: { x: [number, number]; y: [number, number] } = {
  x: [10, -10],
  y: [-14, 14],
};
export const TRACK_SPRING: Transition = { stiffness: 60, damping: 20 };
export const PREVIEW_WINDOW = 1;
