import "./status.css";

interface Props {
  titles: string[];
  /** The video the student is in. */
  current: number;
  onPick: (video: number) => void;
}

/** The videos in one line under the header: passed ones gray, the current one large and green, the rest blue. */
export function StatusLine({ titles, current, onPick }: Props) {
  return (
    <nav className="statusLine" aria-label="Videos">
      <ol>
        {titles.map((title, video) => (
          <li key={title} className={video < current ? "past" : undefined}>
            <button
              type="button"
              aria-current={video === current ? "step" : undefined}
              onClick={() => onPick(video)}
            >
              <span>
                <b>{video + 1}</b>
              </span>
              {title}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
