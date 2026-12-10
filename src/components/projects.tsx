import type { ReactNode } from "react";
import reactLogo from "#assets/react.svg";
import typescriptLogo from "#assets/typescript-16-svgrepo-com.svg";
import glslLogo from "#assets/glsl-svgrepo-com.svg";
import "#styles/projects.css";
import {TechStack, TechItems} from "./techstack";
import type { TechStackData } from "./techstack";


const TagItems = {
  PERSONAL_PROJECT: {
    bg_color: "#323882",
    name: "personal project",
  },
  SCHOOL_PROJECT: {
    bg_color: "#aa3322",
    name: "school project",
  },
  GROUP_PROJECT: {
    bg_color: "#5566ee",
    name: "group project",
  },
  NO_AI_CODE: {
    bg_color: "#77569e",
    name: "no ai code",
  },
  VIBE_CODING: {
    bg_color: "#569e77",
    name: "vibe coding",
  },
  HACKATHON: {
    bg_color: "#323232",
    name: "Hackathon",
  },
} as const;

const projects = [
  {
    name: "OmniClaw",
    date: "May 2026",
    tags: [ TagItems.HACKATHON, TagItems.GROUP_PROJECT, TagItems.VIBE_CODING],
    stack: [ TechItems.CLAUDE_CODE, TechItems.CODEX, TechItems.REACT, TechItems.TYPESCRIPT, TechItems.FASTAPI, TechItems.MCP ],
    gh_link: "https://github.com/Benjamincf0/omniclaw",
    description: (
      <>Built an <strong>MCP server</strong> for a student portal, empowering agents to help with homework and emails. Integrated <strong>OAuth2</strong> to let users login from their favourite MCP client (i.e. Codex / Claude code). Automated a secondary login flow using a backend <strong>playwright</strong> instance to log into Omnivox on a user’s behalf. <strong>Reverse engineered</strong> the Omnivox website to replicate the http headers and intercept the bearer token.</>
    ),
    visual_link:
      "https://www.youtube.com/embed/bILXbqu0I_Q",
  },
  {
    name: "CPU",
    date: "August 2026",
    tags: [ TagItems.SCHOOL_PROJECT ],
    stack: [  ],
    gh_link: "https://github.com/Benjamincf0/uni/tree/main/ecse324/lab1",
    description: (
      <>Designed and implemented an <strong>ARM cpu</strong> using logic gates. Designed an <strong>ALU</strong>, register file, and a state machine to manage the 5 stage instructions. Implemented <strong>conditional branching</strong> operations, along with memory read/write. Tested the cpu by executing <strong>assembly instructions</strong> that performed multiplication.</>
    ),
    visual_link:
      "./projects/cpu.png",
  },
  {
    name: "NeuralFlow",
    date: "May 2026",
    tags: [ TagItems.PERSONAL_PROJECT, TagItems.NO_AI_CODE ],
    stack: [ TechItems.PYGAME, TechItems.PYTHON, TechItems.NUMPY ],
    gh_link: "https://github.com/Benjamincf0/Neural-Network-Library",
    description: (
      <>Created a NN library complete with <strong>mini-batch gradient descent</strong> and activation/cost functions. Trained a sequential neural network achieving <strong>∼96% test accuracy</strong> on <strong>MNIST</strong> dataset. Implemented customizable network and layer shapes for enhanced flexibility and scalability. Visualized inference with an interactive real-time digit recognition game using <strong>PyGame</strong></>
    ),
    visual_link: "https://www.youtube.com/embed/4Dq92_spTPA",
  },
  {
    name: "Miniasyncio",
    date: "June 2026",
    tags: [ TagItems.PERSONAL_PROJECT, TagItems.NO_AI_CODE ],
    stack: [ TechItems.PYTHON ],
    gh_link: "https://github.com/Benjamincf0/learning/tree/main/asyncpy",
    description: (
      <>Built my own mini <strong>asyncio</strong> from scratch to understand how <code>async</code>/<code>await</code> really works. Coroutines are just <strong>generators</strong> that yield control back to a single-threaded <strong>event loop</strong>, letting tasks take turns through <strong>cooperative multitasking</strong>. Published it on <a href="https://pypi.org/project/miniasyncio/" target="_blank"><strong>PyPI</strong></a>.</>
    ),
    visual_link:
      "./projects/miniasyncio.png",
  },
  {
    name: "Game of Life",
    date: "December 2026",
    tags: [ TagItems.SCHOOL_PROJECT, TagItems.NO_AI_CODE ],
    stack: [  ],
    gh_link: "https://github.com/Benjamincf0/uni/tree/main/ecse324/lab4",
    description: (
      <>Implemented <strong>Conway's Game of Life</strong> entirely in <strong>ARM assembly</strong> for the DE1-SoC board, running it on the <strong>CPUlator</strong> simulator. Wrote my own <strong>VGA driver</strong> to draw pixels, lines, and the 16x12 grid by writing straight to the pixel buffer, and a <strong>PS/2 keyboard driver</strong> that polls the FIFO and ignores break codes. Move the cursor with WASD, toggle cells with space, and press n to step a generation. Each cell is a byte: the next state goes in <strong>bit 1</strong>, then a second pass shifts it down so every cell updates at once.</>
    ),
    visual_link: "./projects/game_of_life.mp4",
  },
  {
    name: "FPV Drone",
    date: "2026",
    tags: [ TagItems.PERSONAL_PROJECT ],
    stack: [],
    description: (
      <>Built an <strong>FPV drone</strong> from individual parts and learned to <strong>solder</strong> along the way, wiring up the <strong>flight controller</strong>, motors, receiver and <strong>transmitter</strong> myself. Then configured it in <strong>Betaflight</strong> and took it flying.</>
    ),
    visual_link: "https://www.youtube.com/embed/x-isBKYxIKo",
  },
  {
    name: "Tools4Fools",
    date: "Fall 2026",
    tags: [ TagItems.SCHOOL_PROJECT, TagItems.GROUP_PROJECT ],
    stack: [ TechItems.JAVA, TechItems.JAVASCRIPT ],
    gh_link: "https://github.com/Benjamincf0/Tools4Fools",
    description: (
      <>A hardware store app for <strong>renting tools</strong> and signing up for <strong>workshops</strong>, built by a team of 6. Customers rent tools and earn loyalty rewards, employees inspect returned tools, and managers run the inventory. I worked across the <strong>Spring Boot</strong> + <strong>PostgreSQL</strong> backend and the <strong>Vue 3</strong> frontend, and on testing.</>
    ),
    visual_link: "./projects/tools4fools.png",
  },
  {
    name: "RoboDelivery",
    date: "November 2025",
    tags: [ TagItems.SCHOOL_PROJECT, TagItems.GROUP_PROJECT, TagItems.NO_AI_CODE ],
    stack: [ TechItems.PYTHON , TechItems.RASPBERRY_PI ],
    gh_link: "https://github.com/BagetTeam/bakers-pi-final",
    description: (
      <>A robot that <strong>delivers packages to rooms automatically</strong>! It <strong>traverses the map</strong>, looks through rooms without meetings (red pads) and finds the package landing pad (green pad) where the package is going to be delivered at. After a successful delivery, it returns back to the mail room (blue room), and celebrates. Cool sound effects added to the robot to give a nice ambiance when the robot is traveling and delivering packages, including a superb audio when it finishes its job.. ;)</>
    ),
    visual_link: "https://www.youtube.com/embed/plpx3dQ-prg",
  },
  {
    name: "Unfraudify",
    date: "May 2026",
    tags: [ TagItems.HACKATHON, TagItems.GROUP_PROJECT, TagItems.VIBE_CODING],
    stack: [ TechItems.GMAPS, TechItems.CODEX, TechItems.REACT, TechItems.TYPESCRIPT ],
    gh_link: "https://github.com/Benjamincf0/unfraud",
    description: (
      <>A fraud triage app built for the MCP Hacks challenge. Ingests a CSV of card transactions, scores every row for <strong>fraud risk</strong>, explains each alert in plain language. Gives a human reviewer a <strong>keyboard-driven queue</strong> to approve, dismiss, or escalate decisions.</>
    ),
    visual_link:
      "https://www.youtube.com/embed/UJjLP23gBKk",
  },
  {
    name: "WebChat",
    date: "May 2026",
    tags: [ TagItems.PERSONAL_PROJECT, TagItems.NO_AI_CODE],
    stack: [ TechItems.CSS, TechItems.HTML, TechItems.JAVASCRIPT, TechItems.FIREBASE],
    gh_link: "https://github.com/Benjamincf0/WebChat",
    description: (
      <>Developed a <strong>full-stack</strong> web messaging platform with <strong>authentication</strong> to message friends. Programmed search and adding friends features with <strong>Cloud Functions</strong>. Implemented <strong>Firestore security rules</strong> to ensure secure communications.</>
    ),
    visual_link: "https://www.youtube.com/embed/jmI3FrzOFIY",
  },
  {
    name: "C-Snake",
    date: "May 2026",
    tags: [ TagItems.PERSONAL_PROJECT, TagItems.NO_AI_CODE ],
    stack: [ TechItems.C ],
    gh_link: "https://github.com/Benjamincf0/cnake",
    description: (
      <>Learned <strong>ANSI escape sequences</strong> to render stuff to the screen with colours, etc. Implemented a <strong>circular array</strong> using a struct. Used <strong>termios</strong> to customize the terminal and to allow for non-blocking & non-buffered controls.</>
    ),
    visual_link: "https://www.youtube.com/embed/jgfgDvXhVFg",
  },
  {
    name: "CheeseOps",
    date: "May 2026",
    tags: [ TagItems.SCHOOL_PROJECT, TagItems.GROUP_PROJECT, TagItems.NO_AI_CODE ],
    stack: [ TechItems.UMPLE, TechItems.JAVA ],
    gh_link: "https://github.com/Benjamincf0/CheeseManager",
    description: (
      <>Developed an application for a comté cheese distribution business following the <strong>MVC</strong> pattern in Java. Created an aesthetically pleasing user interface with <strong>JavaFX</strong> using reusable components. Collaborated with teammates to create a <strong>UML</strong> class diagram and state diagram using <strong>Umple</strong>.</>
    ),
    visual_link: "./projects/cheese_manager.png",
  },
  {
    name: "Plushie Detector",
    date: "November 2025",
    tags: [ TagItems.PERSONAL_PROJECT ],
    stack: [ TechItems.PYTHON , TechItems.JUPYTER_LAB, TechItems.LABEL_STUDIO ],
    gh_link: "https://github.com/Benjamincf0/plushie_detector",
    description: (
      <>Fine-tuned a <strong>YOLOv8 segmentation</strong> model to recognize my plushies live on webcam. Built my own <strong>dataset</strong> from webcam frames labelled in <strong>Label Studio</strong>, and trained on my MacBook's GPU (<strong>MPS</strong>) to <strong>0.75 mAP50</strong>. Validation plateaued while training loss kept falling: it needs more data, not more epochs.</>
    ),
    visual_link: "./projects/example_segmentation.png",
  },
  {
    name: "Biximap",
    date: "May 2026",
    tags: [ TagItems.PERSONAL_PROJECT ],
    stack: [ TechItems.GMAPS, TechItems.PYTHON , TechItems.JUPYTER_LAB ],
    gh_link: "https://github.com/Benjamincf0/learning",
    description: (
      <>I used bixi's <strong>open data</strong> in combination with the <strong>google maps routes api</strong> to guess the paths taken by bixi riders, and plot them into a nice <strong>heatmap</strong>. Take a look at the notebooks if you like :)</>
    ),
    visual_link: "./projects/biximap.png",
  },
];

interface ProjectCardTag {
  name: string;
  bg_color: string;
}

interface ProjectCardProps {
  name: string;
  date: string;
  tags: ProjectCardTag[];
  stack: TechStackData[];
  gh_link?: string;
  live_link?: string;
  description: ReactNode;
  visual_link: string;
}

export default function Projects() {
  return (
    <>
      <div id="projects">
        {projects.map((project) => (
          <Projectcard key={project.name} {...project} />
        ))}
      </div>
    </>
  );
}

function Projectcard({
  name,
  tags,
  stack,
  gh_link,
  live_link,
  description,
  visual_link,
}: ProjectCardProps) {
  return (
    <div key={name} className="projectCard card">
      <div className="top">
        {visual_link.includes("https://www.youtube.com") ? (
          <iframe
            width="100%"
            height="100%"
            src={visual_link}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        ) : ""}
        {visual_link.endsWith(".png")?(
        <img width="100%" src={visual_link}/>
        ):""}
        {visual_link.endsWith(".mp4") ? (
          <video src={visual_link} autoPlay loop muted playsInline />
        ) : ""}
      </div>
      <div className="bottom">
        <div className="header">
          <div className="tags">
            {tags.map(({ name, bg_color }) => (
              <p key={name} style={{ "--tag-color": bg_color } as React.CSSProperties}>
                {name}
              </p>
            ))}
          </div>
          <div className="projectTitle">
          <h3>{name}</h3>
          {gh_link ? (
            <a className="github" href={gh_link} target="_blank">
              <svg
                href={gh_link}
                role="presentation"
                aria-hidden="true"
              >
                <use href="/icons.svg#github-icon"></use>
              </svg>
            </a>
          ) : null}
          </div>
        </div>
        <div className="mainContent">
          <p className="description">{description}</p>
          <TechStack stack={stack} />
        </div>
      </div>
    </div>
  );
}
