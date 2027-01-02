"use client";

import { useEffect, useRef } from "react";
import login from "./login.webp";
import "./intro.css";

/** Set once the introduction has been closed, so that it opens by itself only on the first visit. */
const SEEN = "intro-seen";

/** Video 1. Too large for git, so it is copied into `public/video/` by hand. */
const VIDEO = "/video/intro.mp4";

export function Intro() {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  function play() {
    const player = video.current;
    if (!player) return;
    // A browser refuses sound before the first click on the page; the video then starts muted.
    player.play().catch(() => {
      player.muted = true;
      player.play().catch(() => {});
    });
  }

  function open() {
    if (!dialog.current || dialog.current.open) return;
    dialog.current.showModal();
    if (video.current) {
      video.current.muted = false;
      video.current.currentTime = 0;
    }
    play();
  }

  function close() {
    video.current?.pause();
    localStorage.setItem(SEEN, "1");
  }

  useEffect(() => {
    if (!localStorage.getItem(SEEN)) document.getElementById("how-it-works")?.click();
  }, []);

  return (
    <>
      <button type="button" id="how-it-works" className="introOpen" onClick={open}>
        How it works
      </button>
      <dialog ref={dialog} className="intro" aria-label="How it works" onClose={close}>
        <video
          ref={video}
          src={VIDEO}
          poster={login.src}
          preload="none"
          playsInline
          onClick={() => (video.current?.paused ? play() : video.current?.pause())}
        />
        <button type="button" onClick={() => dialog.current?.close()}>
          Close ✕
        </button>
      </dialog>
    </>
  );
}
