import "#styles/experiences.css";
import reactLogo from "#assets/react.svg";
import typescriptLogo from "#assets/typescript-16-svgrepo-com.svg";
import glslLogo from "#assets/glsl-svgrepo-com.svg";
import downArrow from "#assets/down-arrow-5-svgrepo-com.svg";
import type { ReactNode } from "react";
import type { TechStackData } from "./techstack";
// import locationIcon from "src/assets/locationIcon.svg";

interface ExperienceData {
  id: string;
  position: string;
  company: string;
  company_logo: string;
  location: { str: string; src: string };
  start_month: string;
  end_month: string;
  description: ReactNode[];
  stack: Array<TechStackData>
}
const experiences = [
  {
    id: "0",
    company: "Rogue-Research",
    company_logo: "rr.png",
    position: "Software Developer Intern",
    location: {
      str: "Montreal, QC",
      src: "https://maps.app.goo.gl/fkQovPx7S62jJm9f7",
    },
    start_month: "Jan. 2026",
    end_month: "Aug. 2026",
    description: [
      <>Contributed to Pyvista & VTK, improving rendering performance over <strong>50x</strong>, and bug fixes.</>,
      <>Implemented <strong>GLSL vertex shaders</strong> for realistic optical distortion in real-time 3D scene rendering.</>,
      <>Engineered a <strong>3D surgical robot emulator</strong>, enabling accurate visualization and simulation for surgery planning.</>,
      <>Refactored a robot’s <strong>networking packet parser</strong> to safely handle bad data, improving communication reliability.</>,
      <>Reimplemented 2 robotic brain-stimulation research papers using <strong>Bayesian optimization and BoTorch</strong>.</>,
      <>Implemented the <strong>SSIM</strong> image comparison algorithm and improved unit-test coverage by <strong>∼20%</strong>.</>,
    ],
    stack: [
      {
        name: "React",
        img_src: reactLogo,
      },
      {
        name: "Typescript",
        img_src: typescriptLogo,
      },
      {
        name: "GLSL",
        img_src: glslLogo,
      },
    ],
  },
  {
    id: "1",
    company: "iSmart AI lab",
    company_logo: "ismart.png",
    position: "AI Researcher Intern",
    location: {
      str: "Montreal, QC",
      src: "https://maps.app.goo.gl/kj6KiMxP2A7ghNg39",
    },
    start_month: "May. 2025",
    end_month: "Dec. 2025",
    description: [
      <>Developed a python video synchronization & compression library using FFmpeg and OpenCV, reducing raw dataset storage size by over <strong>60%</strong> while keeping frame-level sync accurate to <strong>&lt;10ms</strong>.</>,
      <>Coded a <strong>data pre-processing</strong> pipeline in Python and Scipy to clean raw human vital signals with band-pass filters, increasing the signal-noise ratio and cutting manual review time for the research team.</>,
      <>Built and programmed an embedded task labeling device using Arduino and C++, cutting recording segmentation time from hours to minutes per session across <strong>50+ hours</strong> of multi-modal study data.</>,
    ],
    stack: [
      {
        name: "Python",
        img_src: "pythonlogosvg",
      },
    ],
  },
];

export interface CardData {
  id: string;
  title: string;
  subtitle: string;
  logo: string;
  location?: { str: string; src: string };
  start_month: string;
  end_month?: string; // leave out for a single date, e.g. a certification
  description: ReactNode[]; // one entry per bullet
}

// Shared by the Experience and Education sections. A card with no
// bullets has nothing to expand, so it isn't clickable.
export function ExpandableCards({ id, cards }: { id: string; cards: CardData[] }) {
  return (
    <div id={id} className="expandableCards">
      {cards.map(
        ({
          id,
          title,
          subtitle,
          logo,
          location,
          start_month,
          end_month,
          description,
        }) => (
          <li key={id} id={id}>
            <div className="experienceCard card" tabIndex={description.length ? 0 : undefined}>
              <div className="top">
                <img src={"experience-logos/" + logo} alt="" />
                <div className="titleDiv">
                  <h3 className="title">{title}</h3>
                  <h3 className="subTitle">{subtitle}</h3>
                </div>
                <div className="right">
                  {location ? (
                    <a href={location.src} className="location" target="_blank">
                      {location.str}
                    </a>
                  ) : null}
                  <p className="date_range">
                    {end_month ? `${start_month} – ${end_month}` : start_month}
                  </p>
                </div>
              </div>
              {description.length ? (
                <>
                  <div className="bottom">
                    <div className="grower">
                      <p className="description">
                        {description.map((bullet, i) => (
                          <span key={i}>
                            {i > 0 ? "\n" : ""}• {bullet}
                          </span>
                        ))}
                      </p>
                    </div>
                  </div>
                  <img className="expandButton" src={downArrow} />
                </>
              ) : null}
            </div>
          </li>
        ),
      )}
    </div>
  );
}

export default function Experiences() {
  return (
    <ExpandableCards
      id="experiences"
      cards={experiences.map((e: ExperienceData) => ({
        id: "experience-" + e.id,
        title: e.company,
        subtitle: e.position,
        logo: e.company_logo,
        location: e.location,
        start_month: e.start_month,
        end_month: e.end_month,
        description: e.description,
      }))}
    />
  );
}
