import type { Command } from "@/components/CommandBox";
import {
  codeFolder,
  codePath,
  mongoService,
  mongoStart,
  nodeFolder,
  nodePath,
  type Installer,
} from "@/components/steps/installers";

/** `id`: a step of the panel shows this entry. */
export type Problem = {
  id?: string;
  title: string;
  text: string;
  commands?: Command[];
  /** A drawn practice of the fix. */
  walkthrough?: Installer;
  /** Only a Mac has this problem. */
  macOnly?: boolean;
  /** What is different on a Mac. `null`: a Mac does not have this problem. */
  mac?: Partial<Pick<Problem, "title" | "text" | "commands" | "walkthrough">> | null;
};

/** The entries of one system. */
export function problemsFor(mac: boolean): Problem[] {
  if (!mac) return problems.filter((problem) => !problem.macOnly);
  return problems.flatMap((problem) => (problem.mac === null ? [] : [{ ...problem, ...problem.mac }]));
}

export const problems: Problem[] = [
  {
    title: "“npm.ps1 cannot be loaded because running scripts is disabled”",
    text: "PowerShell is not yet allowed to run npm. Run the first line once, then your command again. On a school or work computer that refuses it, write npm.cmd instead of npm.",
    commands: [
      { label: "Let PowerShell run npm", command: "Set-ExecutionPolicy -Scope CurrentUser RemoteSigned -Force" },
    ],
    mac: null,
  },
  {
    id: "node",
    title: "“node” or “npm” is not recognized",
    text: "Close VS Code and PowerShell, open them again and check. To repair it without installing again, add the line below to Path in Windows.",
    commands: [{ label: "The line to add", command: nodeFolder }, { command: "node --version" }],
    walkthrough: nodePath,
    mac: {
      title: "“command not found: node” or “npm”",
      text: "Close VS Code and Terminal, open them again and check. If it stays, run the Node.js .pkg installer again.",
      commands: [{ command: "node --version" }],
      walkthrough: undefined,
    },
  },
  {
    title: "“winget” is not recognized",
    text: "Install “App Installer” from the Microsoft Store, or use the Download buttons instead.",
    mac: {
      title: "“command not found: brew”",
      text: "Run the lines Homebrew printed under Next steps, then close Terminal and open it again.",
      commands: [{ command: "brew --version" }],
    },
  },
  {
    id: "code",
    title: "“code” is not recognized",
    text: "First close PowerShell and open it again. Without the command: in VS Code choose File, then Open Folder. To repair it without installing again, add the line below to Path in Windows.",
    commands: [
      { label: "The line to add", command: codeFolder },
    ],
    walkthrough: codePath,
    mac: {
      title: "“command not found: code”",
      text: "In VS Code press Command+Shift+P, type shell command and choose Install 'code' command in PATH. Or choose File, then Open Folder.",
      commands: [],
      walkthrough: undefined,
    },
  },
  {
    title: "npm cannot find package.json",
    text: "The terminal is in another folder, or the file has another name. The list must show package.json, not package.json.txt.",
    commands: [{ command: "cd ~\\Documents\\ollow-plan" }, { command: "dir" }],
    mac: { commands: [{ command: "cd ~/Documents/ollow-plan" }, { command: "ls" }] },
  },
  {
    title: "npm install stops with a network error",
    text: "Check the internet connection and run it again.",
    commands: [{ command: "npm install" }],
  },
  {
    title: "The address does not open",
    text: "The terminal with npm run dev must stay open. Type http, not https: http://127.0.0.1:3000. If the terminal shows another number, such as 3002, open that one.",
    commands: [{ command: "npm run dev" }],
  },
  {
    title: "Port 3000 is already used by another program",
    text: "Use the address the terminal shows. To free the port, find the number at the end of the LISTENING line and put it in place of 1234.",
    commands: [
      { command: "netstat -ano | findstr :3000" },
      { command: "taskkill /PID 1234 /F" },
    ],
    mac: {
      text: "Use the address the terminal shows. To free the port, find the number in the PID column and put it in place of 1234.",
      commands: [{ command: "lsof -i :3000" }, { command: "kill 1234" }],
    },
  },
  {
    id: "mac-tools",
    macOnly: true,
    title: "“Your Command Line Tools are below the minimum supported version”",
    text: "Apple's tools on this Mac are old. Install the updates in System Settings, General, Software Update. If none is shown, run the first two lines: the first removes the old tools, the second installs them again (press Install and wait). Then install MongoDB again.",
    commands: [
      { label: "1. Remove the old tools: it asks for your Mac password", command: "sudo rm -rf /Library/Developer/CommandLineTools" },
      { label: "2. Install them again", command: "xcode-select --install" },
      { label: "3. Install MongoDB again", command: "brew install mongodb-community@8.0" },
    ],
  },
  {
    id: "mongo-missing",
    title: "“FAILED 1060 … does not exist as an installed service”",
    text: "MongoDB was installed without its service. Uninstall it and install it again with “Install MongoD as a Service” ticked.",
    walkthrough: mongoService,
    mac: null,
  },
  {
    id: "mongo-stopped",
    title: "“ECONNREFUSED 127.0.0.1:27017”, or sign in does not work",
    text: "MongoDB is not running. Open PowerShell with a right click, Run as administrator, and start it.",
    commands: [{ command: "net start MongoDB" }, { command: "sc.exe query MongoDB" }],
    walkthrough: mongoStart,
    mac: {
      text: "MongoDB is not running. Start it, then check that it shows started.",
      commands: [{ command: "brew services start mongodb-community@8.0" }, { command: "brew services list" }],
      walkthrough: undefined,
    },
  },
  {
    title: "The password is refused when you make the account",
    text: "It needs 12 characters or more, typed the same twice. Nothing shows while you type: that is normal. Run the command again.",
    commands: [{ command: "npm run create-admin -- --student" }],
  },
  {
    title: "“Module not found: Can't resolve …”",
    text: "A file is missing, has another name or is in another folder. The message names it: find it in The project and compare the path letter by letter.",
  },
  {
    title: "A red error page that points to one file",
    text: "The file was not copied completely. Open it in VS Code, press Ctrl+A, paste the code again with the Copy code button and save with Ctrl+S.",
    mac: { text: "The file was not copied completely. Open it in VS Code, press Command+A, paste the code again with the Copy code button and save with Command+S." },
  },
];
