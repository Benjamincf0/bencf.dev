import { ExpandableCards } from "./experiences";
import type { CardData } from "./experiences";

const education: CardData[] = [
  {
    id: "education-mcgill",
    title: "McGill University",
    subtitle: "Bachelor of Software Engineering, Minor in Mathematics",
    logo: "mcgill.png",
    location: {
      str: "Montreal, QC",
      src: "https://www.google.com/maps/search/?api=1&query=McGill+University",
    },
    start_month: "Aug. 2024",
    end_month: "May 2028",
    description: [
      <>3.96/4.0 GPA</>,
      <>Awards ($6,000): Alma Mater Entrance Scholarship, Class of Engineering ’83 Scholarship</>,
      <>
        Relevant coursework: Algorithms and Data Structures, Fundamentals of Software Development,
        Intro to Software Engineering, Programming Languages and Paradigms, Intro to Software Systems,
        Computer Organization, Digital Logic, Model-Based Programming, Design Principles and Methods,
        Discrete Structures, Probability and Statistics, Signals and Networks
      </>,
    ],
  },
  {
    id: "education-john-abbott",
    title: "John Abbott College",
    subtitle: "DEC in Science (200.B0)",
    logo: "jac.png",
    location: {
      str: "Sainte-Anne-de-Bellevue, QC",
      src: "https://www.google.com/maps/search/?api=1&query=John+Abbott+College",
    },
    start_month: "2022",
    end_month: "2024",
    description: [<>R score: 35.39</>],
  },
];

export default function Education() {
  return <ExpandableCards id="education" cards={education} />;
}
