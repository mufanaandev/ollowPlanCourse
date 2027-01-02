import { mongoInstaller, nodeInstaller, vscodeInstaller } from "./installers";
import folder from "./pictures/folder.webp";
import marks from "./pictures/marks.json";
import node from "./pictures/node.webp";
import vscode from "./pictures/vscode.webp";
import nodeMac from "./pictures/node-mac.webp";
import vscodeMac from "./pictures/vscode-mac.webp";
import type { Step } from "./Steps";

// "Run it" follows the order of the videos: build without signing in first, sign in last.
// The winget package names and versions were looked up on 2026-12-22.
export const setupIntro =
  "For each program use its Download button, or type the command instead: press the Windows key, type powershell and open Windows PowerShell. After an installation close it and open it again before the check.";

export const setupIntroMac =
  "For each program use its Download button, or type the commands shown. To type a command: press Command and Space, type terminal and press Enter. After an installation close Terminal and open it again before the check.";

// Where the running app and the running course are read in the browser.
const appAddress = { label: "Open in your browser", command: "http://127.0.0.1:3000" };
const courseAddress = { label: "Open in your browser", command: "http://127.0.0.1:3001" };

export const setupSteps: Step[] = [
  {
    id: "step-download",
    title: "Download this course from GitHub",
    text: [
      "This page is a program too. Get it from GitHub and run it on your computer.",
      "Copy the address, open it, press Code, then Download ZIP, and unzip it in Documents.",
    ],
    commands: [{ command: "https://github.com/mufanaandev/ollowPlanCourse" }],
    mac: {
      text: [
        "This page is a program too. Get it from GitHub and run it on your computer.",
        "Copy the address, open it, press Code, then Download ZIP. Open the ZIP, then move the folder ollowPlanCourse-main into Documents.",
      ],
    },
  },
  {
    id: "step-node",
    title: "Install Node.js 26",
    text: "It runs the app. On the page scroll down to Windows Installer (.msi).",
    download: { label: "Download Node.js", href: "https://nodejs.org/en/download" },
    installer: nodeInstaller,
    process: [
      "Open the downloaded .msi file.",
      "Press Next, accept the licence and press Next.",
      "Keep the folder and the features as they are.",
      "Leave “Tools for Native Modules” unticked.",
      "Press Install, answer Yes to Windows, then Finish.",
    ],
    commands: [
      { label: "Or install it from PowerShell", command: "winget install OpenJS.NodeJS.LTS" },
      { label: "Check: the answer starts with v26", command: "node --version", help: [{ label: "node gives an error?", problem: "node" }] },
      { label: "Once: let PowerShell run npm", command: "Set-ExecutionPolicy -Scope CurrentUser RemoteSigned -Force" },
    ],
    site: {
      picture: node,
      marks: marks.node,
      clicks: ["Version v26", "Windows", "x64", "Press Windows Installer (.msi)"],
    },
    mac: {
      text: "It runs the app. On the page choose macOS, then macOS Installer (.pkg).",
      installer: null,
      process: [
        "Open the downloaded .pkg file.",
        "Press Continue, then Agree to the licence.",
        "Press Install and type your Mac password.",
        "Press Close.",
      ],
      commands: [
        { label: "Check: the answer starts with v26", command: "node --version", help: [{ label: "node gives an error?", problem: "node" }] },
      ],
      site: {
        picture: nodeMac,
        marks: marks["node-mac"],
        clicks: ["Version v26", "macOS", "Your Mac: ARM64 (M1 or newer) or x64 (Intel)", "Press macOS Installer (.pkg)"],
      },
    },
  },
  {
    id: "step-run-course",
    title: "Run the course on your computer",
    text: "Open a new PowerShell, run these one by one, then open http://127.0.0.1:3001. Keep that window open.",
    commands: [
      { command: "cd ~\\Documents\\ollowPlanCourse-main\\site" },
      { command: "Set-ExecutionPolicy -Scope CurrentUser RemoteSigned -Force" },
      { command: "npm install" },
      { command: "npm run dev" },
      courseAddress,
   ],
    mac: {
      text: "Open a new Terminal, run these one by one, then open http://127.0.0.1:3001. Keep that window open.",
      commands: [
        { command: "cd ~/Documents/ollowPlanCourse-main/site" },
        { command: "npm install" },
        { command: "npm run dev" },
        courseAddress,
      ],
    },
  },
  {
    id: "step-mongo",
    title: "Install MongoDB 8.0",
    text: "It keeps your data. The button downloads the Windows installer itself (.msi, about 790 MB): there is nothing to choose.",
    download: {
      label: "Download MongoDB",
      href: "https://fastdl.mongodb.org/windows/mongodb-windows-x86_64-8.0.40-signed.msi",
    },
    installer: mongoInstaller,
    process: [
      "Open the downloaded .msi file.",
      "Press Next, accept the licence and press Next.",
      "Choose Complete.",
      "Keep “Install MongoD as a Service” ticked and press Next.",
      "Press Install, answer Yes to Windows, then Finish.",
    ],
    commands: [
      {
        label: "Or install it from PowerShell (the installer opens)",
        command: "winget install MongoDB.Server --version 8.0.23 --interactive",
      },
    ],
    mac: {
      text: "It keeps your data. On a Mac it is installed with Homebrew, by commands. It needs macOS 15 or newer. Run them one by one and wait for each.",
      download: { label: "About Homebrew", href: "https://brew.sh" },
      installer: null,
      process: null,
      commands: [
        { label: "1. Apple's tools: first install every update in System Settings, General, Software Update. Then run this; if it says already installed, go on", command: "xcode-select --install" },
        { label: "2. Homebrew: it asks for your Mac password", command: '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"' },
        { label: "3. When Homebrew ends, run the lines it prints under Next steps. Then check it", command: "brew --version" },
        { label: "4. Add MongoDB to Homebrew", command: "brew tap mongodb/brew" },
        { label: "5. Trust it", command: "brew trust mongodb/brew" },
        { label: "6. Update Homebrew", command: "brew update" },
        { label: "7. Install MongoDB", command: "brew install mongodb-community@8.0", help: [{ label: "Command Line Tools too old?", problem: "mac-tools" }] },
        { label: "8. Start it", command: "brew services start mongodb-community@8.0" },
      ],
    },
  },
  {
    id: "step-mongo-check",
    title: "Check MongoDB",
    text: "When the installation ends, close PowerShell, open it again and run the check.",
    commands: [
      {
        label: "Check: the state is RUNNING",
        command: "sc.exe query MongoDB",
        help: [
          { label: "MongoDB shows STOPPED?", problem: "mongo-stopped" },
          { label: "MongoDB shows 1060?", problem: "mongo-missing" },
        ],
      },
    ],
    mac: {
      text: "When the installation ends, close Terminal, open it again and run the check.",
      commands: [
        {
          label: "Check: mongodb-community shows started",
          command: "brew services list",
          help: [{ label: "It does not show started?", problem: "mongo-stopped" }],
        },
      ],
    },
  },
  {
    id: "step-vscode",
    title: "Install Visual Studio Code",
    text: "Where you make the folders and paste the code.",
    download: { label: "Download VS Code", href: "https://code.visualstudio.com/download" },
    installer: vscodeInstaller,
    process: [
      "Open the downloaded file.",
      "Accept the agreement and press Next.",
      "Keep “Add to PATH” ticked and press Next.",
      "Press Install, then Finish.",
    ],
    commands: [
      {
        label: "Or install it from PowerShell",
        command: "winget install Microsoft.VisualStudioCode",
      },
      { label: "Check: a version number shows", command: "code --version", help: [{ label: "code gives an error?", problem: "code" }] },
    ],
    site: { picture: vscode, marks: marks.vscode, clicks: ["Press Download under Windows"] },
    mac: {
      installer: null,
      process: [
        "Open the downloaded file.",
        "Drag Visual Studio Code into the Applications folder and open it.",
        "Press Command+Shift+P, type shell command, and choose Install 'code' command in PATH.",
        "Close Terminal and open it again.",
      ],
      commands: [
        { label: "Check: a version number shows", command: "code --version", help: [{ label: "code gives an error?", problem: "code" }] },
      ],
      site: { picture: vscodeMac, marks: marks["vscode-mac"], clicks: ["Press Download for macOS"] },
    },
  },
  {
    id: "step-folder",
    title: "Make the project folder",
    text: "An empty folder named ollow-plan, opened in VS Code.",
    process: [
      "In Documents make a new folder and name it ollow-plan.",
      "In VS Code choose File, then Open Folder.",
      "Pick the ollow-plan folder.",
    ],
    commands: [
      { label: "Or in PowerShell: go to Documents", command: "cd ~\\Documents" },
      { label: "Make the folder", command: "mkdir ollow-plan" },
      { label: "Go into it", command: "cd ollow-plan" },
      { label: "Open it in VS Code", command: "code .", help: [{ label: "code . gives an error?", problem: "code" }] },
    ],
    picture: { src: folder, alt: "VS Code with the empty ollow-plan folder open" },
    mac: {
      commands: [
        { label: "Or in Terminal: go to Documents", command: "cd ~/Documents" },
        { label: "Make the folder", command: "mkdir ollow-plan" },
        { label: "Go into it", command: "cd ollow-plan" },
        { label: "Open it in VS Code", command: "code .", help: [{ label: "code . gives an error?", problem: "code" }] },
      ],
    },
  },
];

export const runSteps: Step[] = [
  {
    id: "step-terminal",
    title: "Open a terminal",
    text: "In VS Code choose Terminal, then New Terminal. It opens PowerShell: the line starts with PS.",
    mac: {
      text: "In VS Code choose Terminal, then New Terminal. The line ends with %.",
    },
  },
  {
    id: "step-check",
    title: "Check Node.js",
    text: "The answer must start with v26.",
    commands: [{ command: "node --version" }],
  },
  {
    id: "step-no-sign-in",
    title: "Build without signing in",
    text: "Do this when the settings files are filled. The app then opens without email or password while you build it.",
    commands: [
      { command: "copy .env.example .env.local" },
      { command: "Add-Content .env.local DEV_SKIP_LOGIN=1" },
    ],
    mac: {
      commands: [
        { command: "cp .env.example .env.local" },
        { command: "echo DEV_SKIP_LOGIN=1 >> .env.local" },
      ],
    },
  },
  {
    id: "step-packages",
    title: "Install the packages",
    text: "Once, in the project folder. It needs the internet and takes a few minutes. Run the first command, wait, then the second. No errors means all is well.",
    commands: [{ command: "npm install" }, { command: "npm run typecheck" }],
  },
  {
    id: "step-first-start",
    title: "Start the app",
    text: [
      "Open http://127.0.0.1:3000. There is no sign in yet. Keep the terminal open while you work; Ctrl+C stops the app.",
      "Your app lists its projects. The list is empty for now.",
      "Do not make a project yet: its pages are not filled. You make it in the next video.",
      "You should see: No projects yet.",
      "If you do not see it: check that no file is left to fill, then press Ctrl+C in the terminal, run npm run dev again and refresh the page.",
    ],
    commands: [{ command: "npm run dev" }, appAddress],
  },
  {
    id: "step-see-boq",
    title: "See the BOQ and the Library",
    text: [
      "Refresh the page and make your first project, numbered P-001. It opens on the BOQ. Fill some quantities and save.",
      "Library, Productivity and Settings work now too.",
      "You should see your quantities and a Total in the BOQ. They stay after a refresh.",
      "If you do not see it: check that no file is left to fill, then press Ctrl+C in the terminal, run npm run dev again and refresh the page.",
    ],
    commands: [appAddress],
  },
  {
    id: "step-see-schedule",
    title: "See the man days and the schedule",
    text: [
      "In your project open Resource Loading. Type a Prod./Unit on a few lines and Save.",
      "Prod./Unit is how much one worker does in a day. Then open Schedule.",
      "Give one activity a Duration of 2 days and Save.",
      "You should see Total Man Days in Resource Loading, and a Start and Finish for that activity in Schedule.",
      "If you do not see it: check that no file is left to fill, then press Ctrl+C in the terminal, run npm run dev again and refresh the page.",
    ],
    commands: [appAddress],
  },
  {
    id: "step-see-money",
    title: "See the workers and the money",
    text: [
      "In your project open Manpower, Budget, Cash flow and EVM.",
      "You should see Peak workers, Total budget, Price and Cost, and on EVM, Planned.",
      "If you do not see it: check that no file is left to fill, then press Ctrl+C in the terminal, run npm run dev again and refresh the page.",
    ],
    commands: [appAddress],
  },
  {
    id: "step-see-reports",
    title: "See the reports",
    text: [
      "In your project open Reports and download one.",
      "You should see the file in your Downloads folder. Open it: it shows your project.",
      "If you do not see it: check that no file is left to fill, then press Ctrl+C in the terminal, run npm run dev again and refresh the page.",
    ],
    commands: [appAddress],
  },
  {
    id: "step-account",
    title: "Make your account",
    text: "When every file is filled. Type your email, then a password of 12 characters or more, twice. The password does not show while you type.",
    commands: [{ command: "npm run create-admin -- --student" }],
  },
  {
    id: "step-sign-in-on",
    title: "Turn sign in on",
    text: "Remove one line from one file.",
    process: [
      "In VS Code open the file `.env.local`.",
      "Delete this whole line: ~DEV_SKIP_LOGIN=1~",
      "Save with `Ctrl+S`.",
    ],
    mac: {
      process: [
        "In VS Code open the file `.env.local`.",
        "Delete this whole line: ~DEV_SKIP_LOGIN=1~",
        "Save with `Command+S`.",
      ],
    },
  },
  {
    id: "step-claim",
    title: "Keep your projects",
    text: "What you made without signing in moves to your account. Type the same email.",
    commands: [{ command: "npm run claim-local-data -- --apply" }],
  },
  {
    id: "step-start",
    title: "Start again and sign in",
    text: [
      "In the terminal of the app press Ctrl+C, check and start again, then sign in. If sign in fails, check in Windows Services that MongoDB Server is running.",
      "You should see the building site first. Press Sign in, and after it your projects show. You built it.",
    ],
    commands: [{ command: "npm run typecheck" }, { command: "npm run dev" }, appAddress],
    mac: {
      text: [
        "In the terminal of the app press Control+C, check and start again, then sign in. If sign in fails, check with brew services list that mongodb-community shows started.",
        "You should see the building site first. Press Sign in, and after it your projects show. You built it.",
      ],
    },
  },
  {
    id: "step-real",
    title: "Use it on a real job",
    text: [
      "A house first planned in Primavera and Excel, as an example for learning: it is not a live project. One command puts it all in your app.",
      "Run both lines and type your account email. It only adds: your other projects stay as they are.",
      "Refresh your app and open Project A. You should see $65,186 in the BOQ.",
    ],
    commands: [
      { command: "cd ~\\Documents\\ollow-plan" },
      { command: "node $HOME\\Documents\\ollowPlanCourse-main\\site\\scripts\\project.mjs" },
      appAddress,
   ],
    mac: {
      commands: [
        { command: "cd ~/Documents/ollow-plan" },
        { command: "node $HOME/Documents/ollowPlanCourse-main/site/scripts/project.mjs" },
        appAddress,
      ],
    },
  },
];
