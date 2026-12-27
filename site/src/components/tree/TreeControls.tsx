"use client";

import { useState } from "react";
import { saveList, useStoredList } from "./useStoredFlag";

export function TreeControls({ folderPaths }: { folderPaths: string[] }) {
  const done = useStoredList("done");
  // Undo all asks once more, so that one stray click does not lose the marks.
  const [asking, setAsking] = useState(false);

  return (
    <div className="treeControls">
      <button type="button" className="button outline" onClick={() => saveList("minimized", folderPaths)}>
        Collapse all
      </button>
      <button type="button" className="button outline" onClick={() => saveList("minimized", [])}>
        Expand all
      </button>
      <button
        type="button"
        className="button outline"
        disabled={done.size === 0}
        onClick={() => {
          if (asking) saveList("done", []);
          setAsking(!asking);
        }}
        onBlur={() => setAsking(false)}
      >
        {asking ? "Press again to undo" : "Undo all"}
      </button>
    </div>
  );
}
