"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { chapters, slides } from "./slides";
import "./intro.css";

/** Set once the introduction has been closed, so that it opens by itself only on the first visit. */
const SEEN = "intro-seen";

type Ticks = { ticked: string | null; tick: (point: string) => void };

/** A point the presenter presses once it is explained: it stands out, until another one is pressed or it is pressed again. */
function Point({ text, ticked, tick }: Ticks & { text: string }) {
  return (
    <li>
      <button type="button" aria-pressed={ticked === text} onClick={() => tick(text)}>
        {text}
      </button>
    </li>
  );
}

/** Short points of one kind; the color and the sign say which. */
function Points({ kind, title, points, ...ticks }: Ticks & { kind: string; title?: string; points?: string[] }) {
  if (!points) return null;
  return (
    <div className={kind}>
      {title && <h3>{title}</h3>}
      <ul>
        {points.map((point) => (
          <Point key={point} text={point} {...ticks} />
        ))}
      </ul>
    </div>
  );
}

export function Intro() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [ticked, setTicked] = useState<string | null>(null);
  const slide = slides[index];
  const { picture } = slide;
  const last = index === slides.length - 1;

  const tick = (point: string) => setTicked((old) => (old === point ? null : point));

  function open() {
    setIndex(0);
    setTicked(null);
    dialog.current?.showModal();
  }

  useEffect(() => {
    if (!localStorage.getItem(SEEN) && !dialog.current?.open) dialog.current?.showModal();
  }, []);

  function startSetup() {
    dialog.current?.close();
    document.getElementById("setup")?.scrollIntoView();
  }

  return (
    <>
      <button type="button" id="how-it-works" className="introOpen" onClick={open}>
        How it works
      </button>
      <dialog
        ref={dialog}
        className="intro"
        aria-label="How it works"
        onClose={() => localStorage.setItem(SEEN, "1")}
      >
        <div className="introTop">
          <span>
            <b>How it works</b> {index + 1} of {slides.length}
          </span>
          <button type="button" onClick={() => dialog.current?.close()}>
            Close ✕
          </button>
        </div>

        {picture ? (
          <div className="introSlide" aria-live="polite">
            {/* The key starts each slide at its top. */}
            <div className="introText" key={slide.title}>
              <h2>{slide.title}</h2>
              <Points ticked={ticked} tick={tick} kind="plain" points={slide.points} />
              <Points ticked={ticked} tick={tick} kind="solved" title="Solved" points={slide.solved} />
              <Points ticked={ticked} tick={tick} kind="problem" title="Problems" points={slide.problems} />
              <Points ticked={ticked} tick={tick} kind="solved" title="Ollow Plan solves it" points={slide.answers} />
            </div>
            <figure className="introPicture">
              <div>
                <Image
                  key={slide.title}
                  src={picture.src}
                  alt={picture.alt}
                  sizes="75vw"
                  loading="eager"
                />
              </div>
              {picture.credit && <figcaption>{picture.credit}</figcaption>}
            </figure>
          </div>
        ) : (
          <div className="introCover" key={slide.title} aria-live="polite">
            {slide.eyebrow && <p>{slide.eyebrow}</p>}
            <h2>{slide.title}</h2>
            <ol>
              {slide.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ol>
          </div>
        )}

        <div className="introBottom">
          <button
            type="button"
            className="introStep back"
            disabled={index === 0}
            onClick={() => setIndex(index - 1)}
          >
            Back
          </button>
          <div className="introNames">
            {chapters.map((chapter) => (
              <button
                key={chapter}
                type="button"
                aria-current={chapter === slide.chapter ? "step" : undefined}
                onClick={() => setIndex(slides.findIndex((item) => item.chapter === chapter))}
              >
                {chapter}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="introStep next"
            onClick={last ? startSetup : () => setIndex(index + 1)}
          >
            {last ? "Start setup" : "Next"}
          </button>
        </div>
      </dialog>
    </>
  );
}
