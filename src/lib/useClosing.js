import { useState } from "react";

// Must match the [data-closing] transition duration in index.css.
const EXIT_MS = 150;

/** Plays a modal's exit transition, then calls `done` so the parent can unmount it. */
export function useClosing() {
  const [closing, setClosing] = useState(false);
  const closeThen = (done) => {
    setClosing(true);
    setTimeout(done, EXIT_MS);
  };
  // inert blocks clicks and Enter while closing, so a form cannot submit twice.
  return [{ "data-closing": closing || undefined, inert: closing }, closeThen];
}
