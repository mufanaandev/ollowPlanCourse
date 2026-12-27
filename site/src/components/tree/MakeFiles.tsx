import { CommandBox } from "@/components/CommandBox";
import { CopyButton } from "@/components/CopyButton";
import type { SourceFile } from "./buildTree";
import { makeScript, scriptName } from "./makeScript";
import { ScriptPractice } from "./ScriptPractice";

export function MakeFiles({ files }: { files: SourceFile[] }) {
  const script = makeScript(files);
  const fileCount = files.filter((file) => !file.download).length;

  return (
    <div className="makeFiles" id="make-files">
      <h3>Make all the folders and files at once</h3>
      <CommandBox label="1. Name of the new file" command={scriptName} />
      <p className="commandLabel">2. Paste the script into it and save</p>
      <CopyButton text={script} label="Copy the script" outline />
      <ScriptPractice preview={script.split("\n").slice(0, 12).join("\n")} fileCount={fileCount} />
      <CommandBox label="3. Run it in the terminal" command={`node ${scriptName}`} />
    </div>
  );
}
