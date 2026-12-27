import Image, { type StaticImageData } from "next/image";
import "./site-shot.css";

/** A real download page, with what the student touches on it. */
export type Site = {
  href: string;
  picture: StaticImageData;
  /** Left, top, width and height of each place, in percent of the picture. */
  marks: number[][];
  /** What to do at each place, in the order of the marks. */
  clicks: string[];
};

export function SiteShot({ site, className }: { site: Site; className?: string }) {
  const address = site.href.replace("https://", "");
  return (
    <figure className={`siteShot${className ? ` ${className}` : ""}`}>
      <a className="siteFrame" href={site.href} target="_blank" rel="noreferrer">
        <Image src={site.picture} alt={`The page ${address}`} sizes="700px" />
        {site.marks.map(([left, top, width, height], index) => (
          <span
            key={site.clicks[index]}
            className="siteMark"
            style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
          >
            <b>{index + 1}</b>
          </span>
        ))}
      </a>
      <figcaption>
        <ol>
          {site.clicks.map((click, index) => (
            <li key={click}>
              <b>{index + 1}</b> {click}
            </li>
          ))}
        </ol>
        <a href={site.href} target="_blank" rel="noreferrer">
          {address}
        </a>
      </figcaption>
    </figure>
  );
}
