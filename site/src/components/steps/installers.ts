// Drawn practice screens of the three Windows installers, in our own words.
// They are not screenshots: a newer installer can word or order a screen differently.

export type Row =
  /** Plain text on the screen. */
  | { text: string }
  /** What a terminal shows, such as the error the student got. */
  | { terminal: string[] }
  /** A box of the installer. `mustTick`: Next waits until the student ticks it. */
  | { check: string; on?: boolean; mustTick?: boolean; mark?: boolean }
  /** A button on the screen itself that goes on to the next screen. */
  | { pick: string; about: string; mark?: boolean };

export type Screen = { head: string; rows: Row[]; hint: string; next?: string };

export type Installer = { name: string; window: string; note?: string; screens: Screen[] };

export const nodeInstaller: Installer = {
  name: "Node.js",
  window: "Node.js Setup",
  screens: [
    {
      head: "Welcome to the Node.js Setup Wizard",
      rows: [{ text: "The Setup Wizard will install Node.js on your computer." }],
      hint: "Press Next.",
    },
    {
      head: "End-User License Agreement",
      rows: [
        { text: "Node.js is licensed for use as follows: …" },
        { check: "I accept the terms in the License Agreement", mustTick: true, mark: true },
      ],
      hint: "Tick “I accept”, then press Next.",
    },
    {
      head: "Destination Folder",
      rows: [{ text: "Install Node.js to:  C:\\Program Files\\nodejs\\" }],
      hint: "Keep the folder and press Next.",
    },
    {
      head: "Custom Setup",
      rows: [{ text: "Node.js runtime · npm package manager · Online documentation · Add to PATH" }],
      hint: "Keep everything as it is and press Next.",
    },
    {
      head: "Tools for Native Modules",
      rows: [{ check: "Automatically install the necessary tools", mark: true }],
      hint: "Leave this box empty and press Next.",
    },
    {
      head: "Ready to install Node.js",
      rows: [{ text: "Click Install to begin the installation." }],
      hint: "Press Install. If Windows asks to allow changes, answer Yes.",
      next: "Install",
    },
    {
      head: "Completed the Node.js Setup Wizard",
      rows: [{ text: "Node.js has been successfully installed." }],
      hint: "Press Finish. Then check with node --version.",
      next: "Finish",
    },
  ],
};

export const mongoInstaller: Installer = {
  name: "MongoDB",
  window: "MongoDB 8.0 Setup",
  screens: [
    {
      head: "Welcome to the MongoDB Setup Wizard",
      rows: [{ text: "The Setup Wizard will install MongoDB on your computer." }],
      hint: "Press Next.",
    },
    {
      head: "End-User License Agreement",
      rows: [
        { text: "Server Side Public License …" },
        { check: "I accept the terms in the License Agreement", mustTick: true, mark: true },
      ],
      hint: "Tick “I accept”, then press Next.",
    },
    {
      head: "Choose Setup Type",
      rows: [
        { pick: "Complete", about: "All program features are installed.", mark: true },
        { pick: "Custom", about: "You choose what is installed." },
      ],
      hint: "Choose Complete.",
    },
    {
      head: "Service Configuration",
      rows: [
        { check: "Install MongoD as a Service", on: true, mark: true },
        { text: "Run service as Network Service user · Service Name: MongoDB" },
      ],
      hint: "Leave “Install MongoD as a Service” ticked and press Next.",
    },
    {
      head: "Install MongoDB Compass",
      rows: [{ check: "Install MongoDB Compass", on: true }],
      hint: "Compass is a viewer for the data. The course does not need it: either choice is fine.",
    },
    {
      head: "Ready to install MongoDB",
      rows: [{ text: "Click Install to begin the installation." }],
      hint: "Press Install. If Windows asks to allow changes, answer Yes.",
      next: "Install",
    },
    {
      head: "Completed the MongoDB Setup Wizard",
      rows: [{ text: "MongoDB has been successfully installed." }],
      hint: "Press Finish. Then check with sc.exe query MongoDB.",
      next: "Finish",
    },
  ],
};

export const vscodeInstaller: Installer = {
  name: "VS Code",
  window: "Setup - Microsoft Visual Studio Code",
  screens: [
    {
      head: "License Agreement",
      rows: [
        { text: "This license applies to the Visual Studio Code product. …" },
        { check: "I accept the agreement", mustTick: true, mark: true },
      ],
      hint: "Choose “I accept”, then press Next.",
    },
    {
      head: "Select Destination Location",
      rows: [{ text: "Keep the folder that is offered." }],
      hint: "Press Next.",
    },
    {
      head: "Select Start Menu Folder",
      rows: [{ text: "Visual Studio Code" }],
      hint: "Press Next.",
    },
    {
      head: "Select Additional Tasks",
      rows: [
        { check: "Create a desktop icon" },
        { check: "Add to PATH (requires shell restart)", on: true, mark: true },
      ],
      hint: "Leave “Add to PATH” ticked and press Next.",
    },
    {
      head: "Ready to Install",
      rows: [{ text: "Setup is now ready to begin installing Visual Studio Code." }],
      hint: "Press Install.",
      next: "Install",
    },
    {
      head: "Completing the Visual Studio Code Setup Wizard",
      rows: [{ check: "Launch Visual Studio Code", on: true }],
      hint: "Press Finish. Then check with code --version.",
      next: "Finish",
    },
  ],
};

/** The fix for a command that "is not recognized": add its folder to Path, without installing again. */
function pathRepair(command: string, typed: string, folder: string): Installer {
  return {
    name: `Add ${command} to PATH`,
    window: "Windows",
    note: "Practice: nothing is changed",
    screens: [
      {
        head: "PowerShell: the error",
        rows: [
          {
            terminal: [
              `PS C:\\Users\\you> ${typed}`,
              `${command} : The term '${command}' is not recognized as the name of a cmdlet,`,
              "function, script file, or operable program.",
            ],
          },
        ],
        hint: "First close PowerShell and open it again. Still the same? Press Next to repair it.",
      },
      {
        head: "Start menu",
        rows: [
          { text: "Press the Windows key and type: environment" },
          { pick: "Edit environment variables for your account", about: "Control panel", mark: true },
        ],
        hint: "Open “Edit environment variables for your account”.",
      },
      {
        head: "Environment Variables: user variables",
        rows: [
          { pick: "Path", about: "Click this line, then press Edit.", mark: true },
          { text: "TEMP" },
          { text: "TMP" },
        ],
        hint: "Choose Path and press Edit.",
      },
      {
        head: "Edit environment variable",
        rows: [
          { text: "The folders that are already listed stay as they are." },
          { pick: "New", about: "Makes an empty line at the bottom.", mark: true },
        ],
        hint: "Press New. Do not delete any line.",
      },
      {
        head: "Edit environment variable",
        rows: [{ text: folder }],
        hint: "Paste the line with Ctrl+V and press OK.",
        next: "OK",
      },
      {
        head: "Environment Variables",
        rows: [{ text: `Path now holds the folder of ${command}.` }],
        hint: `Press OK again. Close PowerShell, open it and type ${command} --version.`,
        next: "OK",
      },
    ],
  };
}

export const codeFolder = "%LOCALAPPDATA%\\Programs\\Microsoft VS Code\\bin";
export const nodeFolder = "C:\\Program Files\\nodejs\\";

export const codePath = pathRepair("code", "code .", codeFolder);
export const nodePath = pathRepair("node", "node --version", nodeFolder);

export const mongoStart: Installer = {
  name: "Start MongoDB",
  window: "Windows",
  note: "Practice: nothing is changed",
  screens: [
    {
      head: "PowerShell: the problem",
      rows: [
        {
          terminal: [
            "PS C:\\Users\\you> sc.exe query MongoDB",
            "SERVICE_NAME: MongoDB",
            "        STATE              : 1  STOPPED",
          ],
        },
      ],
      hint: "STOPPED: MongoDB is installed but not running. Press Next.",
    },
    {
      head: "Start menu",
      rows: [
        { text: "Press the Windows key, type powershell and right click Windows PowerShell." },
        { pick: "Run as administrator", about: "Answer Yes to Windows.", mark: true },
      ],
      hint: "Open PowerShell as administrator.",
    },
    {
      head: "Administrator: Windows PowerShell",
      rows: [
        {
          terminal: [
            "PS C:\\Windows\\System32> net start MongoDB",
            "The MongoDB Server (MongoDB) service was started successfully.",
          ],
        },
      ],
      hint: "Type net start MongoDB and press Enter.",
    },
    {
      head: "Check again",
      rows: [{ terminal: ["PS C:\\Users\\you> sc.exe query MongoDB", "        STATE              : 4  RUNNING"] }],
      hint: "RUNNING: MongoDB works.",
      next: "Finish",
    },
  ],
};

export const mongoService: Installer = {
  name: "MongoDB service is missing",
  window: "Windows",
  note: "Practice: nothing is changed",
  screens: [
    {
      head: "PowerShell: the error",
      rows: [
        {
          terminal: [
            "PS C:\\Users\\you> sc.exe query MongoDB",
            "[SC] EnumQueryServicesStatus:OpenService FAILED 1060:",
            "The specified service does not exist as an installed service.",
          ],
        },
      ],
      hint: "1060: MongoDB was installed without its service. Press Next.",
    },
    {
      head: "Settings, Apps, Installed apps",
      rows: [{ text: "MongoDB 8.0" }, { pick: "Uninstall", about: "Removes this installation.", mark: true }],
      hint: "Uninstall MongoDB.",
    },
    {
      head: "Install again: Service Configuration",
      rows: [{ check: "Install MongoD as a Service", mustTick: true, mark: true }],
      hint: "Open the MongoDB installer again and keep this box ticked.",
    },
    {
      head: "Check again",
      rows: [{ terminal: ["PS C:\\Users\\you> sc.exe query MongoDB", "        STATE              : 4  RUNNING"] }],
      hint: "RUNNING: MongoDB works.",
      next: "Finish",
    },
  ],
};
