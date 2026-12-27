import { CopyButton } from "./CopyButton";
import "./command.css";

export type Command = { label?: string; command: string };

export function CommandBox({ label, command }: Command) {
  // An address can also be opened from here, in its own tab.
  const address = /^https?:\/\//.test(command);

  return (
    <div>
      {label && <p className="commandLabel">{label}</p>}
      <div className="command">
        <code>{command}</code>
        <span className="commandButtons">
          {address && (
            <a className="button outline" href={command} target="_blank" rel="noreferrer">
              Open
            </a>
          )}
          <CopyButton text={command} outline />
        </span>
      </div>
    </div>
  );
}
