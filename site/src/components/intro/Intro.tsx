"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import login from "./login.webp";
import "./intro.css";

/** Set once the introduction has been closed, so that it opens by itself only on the first visit. */
const SEEN = "intro-seen";

export function Intro() {
  const dialog = useRef<HTMLDialogElement>(null);

  function open() {
    dialog.current?.showModal();
  }

  useEffect(() => {
    if (!localStorage.getItem(SEEN) && !dialog.current?.open) dialog.current?.showModal();
  }, []);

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
          <b>How it works</b>
          <button type="button" onClick={() => dialog.current?.close()}>
            Close ✕
          </button>
        </div>
        <div className="introPicture">
          <Image src={login} alt="The sign in page of Ollow Plan" sizes="90vw" loading="eager" />
        </div>
      </dialog>
    </>
  );
}
