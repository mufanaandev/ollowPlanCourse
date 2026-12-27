import type { StaticImageData } from "next/image";
import gantt from "./history/gantt.png";
import paper from "./history/paper.jpg";
import software from "./history/software.png";
import stress from "./history/stress.jpg";
import boq from "./pictures/boq.webp";
import budget from "./pictures/budget.webp";
import cashflow from "./pictures/cashflow.webp";
import earned from "./pictures/earned.webp";
import library from "./pictures/library.webp";
import login from "./pictures/login.webp";
import manpower from "./pictures/manpower.webp";
import newProject from "./pictures/new-project.webp";
import productivity from "./pictures/productivity.webp";
import reports from "./pictures/reports.webp";
import resources from "./pictures/resources.webp";
import schedule from "./pictures/schedule.webp";
import settings from "./pictures/settings.webp";
import register from "./pictures/register.webp";

export const chapters = ["History", "Workflow", "Your turn"] as const;

export type Slide = {
  chapter: (typeof chapters)[number];
  title: string;
  /** A small line above the title of a title page. */
  eyebrow?: string;
  /** The explanation, as short points. */
  points: string[];
  /** What this stage solved of the one before. */
  solved?: string[];
  /** Short points, shown apart from the explanation. */
  problems?: string[];
  /** How Ollow Plan answers them. */
  answers?: string[];
  /** A slide without a picture is a title page: its points stand in one line in the middle. */
  picture?: { src: StaticImageData; alt: string; credit?: string };
};

/** The pictures of the app come from `docs/capture-tools/intro.mjs`; the project shown is made up. */
export const slides: Slide[] = [
  {
    chapter: "History",
    title: "Welcome to Ollow Plan",
    points: ["History", "Workflow", "Your turn"],
  },
  {
    chapter: "History",
    title: "Paper and hand",
    points: [
      "The plan was drawn on paper",
      "Quantities, days and money were worked out by hand",
    ],
    problems: [
      "Everything is counted by hand",
      "The work is slow",
      "Mistakes are easy",
      "One change means drawing again",
    ],
    picture: { src: paper, alt: "A plan drawn on paper", credit: "homegets.com, CC BY 2.0" },
  },
  {
    chapter: "History",
    title: "Gantt chart and critical path",
    points: [
      "The Gantt chart shows each activity as a bar over time",
      "The Critical Path Method came in the late 1950s",
    ],
    solved: [
      "The whole plan is seen at a glance",
      "You know which activities cannot be late",
    ],
    problems: [
      "Still drawn by hand",
      "One delay means drawing the plan again",
    ],
    picture: { src: gantt, alt: "The parts of a Gantt chart", credit: "Wikimedia Commons, public domain" },
  },
  {
    chapter: "History",
    title: "Computers",
    points: [
      "Most people use Excel, Primavera P6 or Microsoft Project",
      "All three are powerful",
    ],
    solved: [
      "The computer does the calculations",
      "A change no longer means drawing again",
    ],
    problems: [
      "Primavera and Project cost money",
      "They take time to learn",
    ],
    picture: {
      src: software,
      alt: "A house schedule in GanttProject",
      credit: "A schedule in GanttProject. GanttProject Developers, CC BY-SA 3.0",
    },
  },
  {
    chapter: "History",
    title: "What is still hard",
    points: [
      "Even with computers, the work of one job is split",
    ],
    problems: [
      "The BOQ is in one file",
      "The schedule is in another program",
      "The money is in a third",
      "Change one number and you correct the rest by hand",
    ],
    answers: [
      "Everything is in one place",
      "You type the work once and the rest follows",
    ],
    picture: { src: stress, alt: "A tired person at a desk", credit: "CIPHR Connect, CC BY 2.0" },
  },
  {
    chapter: "Workflow",
    title: "Now let us begin",
    eyebrow: "How Ollow Plan works",
    points: ["Settings", "Library", "Productivity", "Project", "BOQ", "Schedule", "Money", "Reports"],
  },
  {
    chapter: "Workflow",
    title: "Sign in",
    points: [
      "Sign in with your e-mail and password",
      "The first page builds a sample project before your eyes",
    ],
    picture: { src: login, alt: "The sign in page: a site being built over its figures" },
  },
  {
    chapter: "Workflow",
    title: "Settings",
    points: [
      "The workers and units of the whole app",
      "The common ones are already built in",
    ],
    picture: { src: settings, alt: "The workers and units in Settings" },
  },
  {
    chapter: "Workflow",
    title: "Library",
    points: [
      "Your own list of work, with the price of one unit",
      "Written once, used in every project",
    ],
    picture: { src: library, alt: "The Library of work and prices" },
  },
  {
    chapter: "Workflow",
    title: "Productivity",
    points: [
      "Each work type shows what each worker does in one day",
      "The app uses it to count the days of work",
    ],
    picture: { src: productivity, alt: "The work types and what each worker does in one day" },
  },
  {
    chapter: "Workflow",
    title: "New project",
    points: [
      "Give the project a name and a start date",
      "It takes a copy of your Library",
    ],
    picture: { src: newProject, alt: "The form of a new project" },
  },
  {
    chapter: "Workflow",
    title: "Projects",
    points: [
      "All your projects in one list",
      "Each with its start, finish and total",
    ],
    picture: { src: register, alt: "The list of projects" },
  },
  {
    chapter: "Workflow",
    title: "BOQ",
    points: [
      "Type the quantity of each piece of work",
      "The app works out the total",
    ],
    picture: { src: boq, alt: "The bill of quantities of a small house" },
  },
  {
    chapter: "Workflow",
    title: "Resource loading",
    points: [
      "The days of each kind of worker",
      "Worked out from the BOQ and Productivity",
    ],
    picture: { src: resources, alt: "Man Days of each line" },
  },
  {
    chapter: "Workflow",
    title: "Schedule",
    points: [
      "When each activity starts and ends",
      "A red bar is critical: if it is late, the project is late",
    ],
    picture: { src: schedule, alt: "Gantt chart and the crew of the walls" },
  },
  {
    chapter: "Workflow",
    title: "Manpower",
    points: [
      "How many workers are needed each day",
      "Compare it with the workers you have",
    ],
    picture: { src: manpower, alt: "Workers on each day" },
  },
  {
    chapter: "Workflow",
    title: "Budget",
    points: [
      "The money of the BOQ, spread over the dates of the schedule",
    ],
    picture: { src: budget, alt: "Budget of each week" },
  },
  {
    chapter: "Workflow",
    title: "Cash flow",
    points: [
      "When you pay for the work and when the client pays you",
      "The most money you must carry yourself",
    ],
    picture: { src: cashflow, alt: "Money out and money received" },
  },
  {
    chapter: "Workflow",
    title: "Earned value",
    points: [
      "You record what is done on the site",
      "The app shows if you are late or over the cost",
    ],
    picture: { src: earned, alt: "Planned, earned and actual cost" },
  },
  {
    chapter: "Workflow",
    title: "Reports",
    points: [
      "Your work comes out as Excel or PDF",
    ],
    picture: { src: reports, alt: "Report cards with Excel and PDF buttons" },
  },
  {
    chapter: "Your turn",
    title: "What you will do",
    points: [
      "Set up your computer",
      "Fill the files",
      "Run the app",
    ],
  },
];
