import { partOf, parts, type Part } from "@/components/parts/parts";
import data from "@/data/files.json";
import milestones from "@/data/milestones.json";
import fillGroups from "./fillGroups.json";
// The steps of the course, grouped by video. A step is numbered video.step (1.2).

export type GuideStep = {
  id: string;
  title: string;
  /** What `scripts/fill.mjs` is told, to fill the files of this step at once. */
  fill?: string;
  /** The part of the app whose files this step fills. */
  part?: Part;
  /** Where on the page the step is done: an element id, or a path of the project tree. */
  target?: { id: string } | { path: string | string[] };
};

export type Video = { title: string; steps: GuideStep[]; part?: Part };

// The settings files lie directly in the project folder.
const rootFiles = data.files.map((file) => file.path).filter((path) => !path.includes("/"));

const fillTitles: Record<Part, string> = {
  core: "Core: the calculations",
  server: "Server: the database",
  web: "Web: the screens",
  app: "App: the addresses",
  setup: "Settings and scripts",
};

/** One step for each part of the app that these screens need, with its files framed in the tree. */
function fill(name: keyof typeof fillGroups): GuideStep[] {
  const screens = fillGroups[name] as (keyof typeof milestones)[];
  const files = screens.flatMap((screen) => milestones[screen]);
  return parts.flatMap(({ id: part }) => {
    const path = files.filter((file) => partOf(file) === part);
    if (path.length === 0) return [];
    const id = `${name}-${part}`;
    return [{ id, title: fillTitles[part], part, fill: `${name} ${part}`, target: { path } }];
  });
}

export const videos: Video[] = [
  {
    title: "How It Works",
    steps: [
      {
        id: "how-open",
        title: "Watch how it works",
        target: { id: "how-it-works" },
      },
    ],
  },
  {
    title: "Start Here",
    part: "setup",
    steps: [
      {
        id: "start-download",
        title: "Download this course from GitHub",
        target: { id: "step-download" },
      },
      {
        id: "start-node",
        title: "Install Node.js",
        target: { id: "step-node" },
      },
      {
        id: "start-run",
        title: "Run the course on your computer",
        target: { id: "step-run-course" },
      },
      {
        id: "start-look",
        title: "See what we will build",
        target: { id: "project" },
      },
    ],
  },
  {
    title: "Set Up Your Computer",
    part: "setup",
    steps: [
      {
        id: "setup-node",
        title: "Check Node.js",
        target: { id: "step-node" },
      },
      {
        id: "setup-mongo",
        title: "Install MongoDB",
        target: { id: "step-mongo" },
      },
      {
        id: "setup-mongo-check",
        title: "Check MongoDB",
        target: { id: "step-mongo" },
      },
      {
        id: "setup-vscode",
        title: "Install VS Code",
        target: { id: "step-vscode" },
      },
    ],
  },
  {
    title: "Make The Project",
    part: "setup",
    steps: [
      {
        id: "project-folder",
        title: "Make the project folder",
        target: { id: "step-folder" },
      },
      {
        id: "project-files",
        title: "Make all folders and files",
        target: { id: "make-files" },
      },
      {
        id: "project-root",
        title: "Fill the settings files and scripts",
        fill: "settings",
        target: { path: ["scripts/", ...rootFiles] },
      },
      {
        id: "project-no-sign-in",
        title: "Build without signing in",
        target: { id: "step-no-sign-in" },
      },
      {
        id: "project-packages",
        title: "Install the packages",
        target: { id: "step-packages" },
      },
    ],
  },
  {
    title: "See Your Projects",
    steps: [
      ...fill("projects"),
      {
        id: "see-projects",
        title: "Run and see",
        target: { id: "step-first-start" },
      },
    ],
  },
  {
    title: "BOQ And Library",
    steps: [
      ...fill("boq"),
      {
        id: "see-boq",
        title: "Run and see",
        target: { id: "step-see-boq" },
      },
    ],
  },
  {
    title: "Man Days And Schedule",
    steps: [
      ...fill("schedule"),
      {
        id: "see-schedule",
        title: "Run and see",
        target: { id: "step-see-schedule" },
      },
    ],
  },
  {
    title: "Workers And Money",
    steps: [
      ...fill("money"),
      {
        id: "see-money",
        title: "Run and see",
        target: { id: "step-see-money" },
      },
    ],
  },
  {
    title: "Reports",
    steps: [
      ...fill("reports"),
      {
        id: "see-reports",
        title: "Run and see",
        target: { id: "step-see-reports" },
      },
    ],
  },
  {
    title: "Sign In",
    steps: [
      ...fill("signin"),
      {
        id: "run-account",
        title: "Make your account",
        target: { id: "step-account" },
      },
      {
        id: "sign-in-on",
        title: "Turn sign in on",
        target: { id: "step-sign-in-on" },
      },
      {
        id: "claim-data",
        title: "Keep your projects",
        target: { id: "step-claim" },
      },
      {
        id: "run-start",
        title: "Start again and sign in",
        target: { id: "step-start" },
      },
    ],
  },
  {
    title: "Use It On A Real Job",
    steps: [
      {
        id: "real-project",
        title: "Make the real project",
        target: { id: "step-real" },
      },
    ],
  },
];
