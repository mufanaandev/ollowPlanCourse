"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import boq from "./boq.webp";
import budget from "./budget.webp";
import cashflow from "./cashflow.webp";
import earned from "./earned.webp";
import manpower from "./manpower.webp";
import schedule from "./schedule.webp";
import "./gallery.css";

// Screens of the finished app with made-up projects. Two show at a time and change while scrolling.
const pairs: { src: StaticImageData; alt: string }[][] = [
  [
    { src: manpower, alt: "Manpower histogram" },
    { src: cashflow, alt: "Cash flow chart" },
  ],
  [
    { src: schedule, alt: "Schedule with a Gantt chart" },
    { src: earned, alt: "Earned value chart" },
  ],
  [
    { src: boq, alt: "Bill of quantities" },
    { src: budget, alt: "Budget chart" },
  ],
];

/** How far the page scrolls before the next two pictures come in. */
const SCROLL_PER_PAIR = 900;

export function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    function choose() {
      const passed = Math.max(0, -(ref.current?.getBoundingClientRect().top ?? 0));
      setActive(Math.floor(passed / SCROLL_PER_PAIR) % pairs.length);
    }
    choose();
    window.addEventListener("scroll", choose, { passive: true });
    return () => window.removeEventListener("scroll", choose);
  }, []);

  return (
    <aside ref={ref} className="gallery" aria-label="The app you will build">
      <div className="galleryStack">
        {pairs.map((pair, index) => (
          <div
            key={pair[0].alt}
            className={index === active ? "galleryPair active" : "galleryPair"}
            aria-hidden={index !== active}
          >
            {pair.map((shot) => (
              <Image key={shot.alt} src={shot.src} alt={shot.alt} sizes="480px" />
            ))}
          </div>
        ))}
      </div>
    </aside>
  );
}
