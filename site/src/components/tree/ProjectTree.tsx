import data from "@/data/files.json";
import { Gallery } from "@/components/gallery/Gallery";
import { Key } from "@/components/os/Key";
import { Legend } from "@/components/parts/Legend";
import { buildTree, folderPaths } from "./buildTree";
import { FolderBranch } from "./FolderBranch";
import { MakeFiles } from "./MakeFiles";
import { TreeControls } from "./TreeControls";
import "./tree.css";

const root = buildTree("ollow-plan", data.files);

export function ProjectTree() {
  return (
    <section className="section" id="project">
      {/* The pictures lie beside the whole section, so that they begin level with its title. */}
      <div className="treeArea">
        <div className="treeMain">
          <h2>2. The project</h2>
          <p>
            Make the same folders and files: with the script below, or one by one. Then open a file,
            copy its code, paste it and save with <Key letter="S" />. A file with Download goes into the same
            folder.
          </p>
          <MakeFiles files={data.files} />
          <div className="tree">
            <div className="treeBar">
              <Legend />
              <TreeControls folderPaths={folderPaths(root)} />
            </div>
            <FolderBranch folder={root} root />
          </div>
        </div>
        <Gallery />
      </div>
    </section>
  );
}
