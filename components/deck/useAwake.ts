"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** True while the pointer moves and for 2.5s after. `sleep` ends it at once. */
export function useAwake() {
  const [awake, setAwake] = useState(false);
  const timer = useRef<number>(undefined);

  const sleep = useCallback(() => {
    clearTimeout(timer.current);
    setAwake(false);
  }, []);

  useEffect(() => {
    let last = "";
    const wake = (e: PointerEvent) => {
      // Browsers send a move event without real movement when the page changes under a resting mouse.
      const at = `${e.screenX},${e.screenY}`;
      const moved = last !== "" && at !== last;
      last = at;
      if (e.type === "pointermove" && !moved) return;
      setAwake(true);
      clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setAwake(false), 2500);
    };
    addEventListener("pointermove", wake);
    addEventListener("pointerdown", wake);
    return () => {
      removeEventListener("pointermove", wake);
      removeEventListener("pointerdown", wake);
      clearTimeout(timer.current);
    };
  }, []);

  return { awake, sleep };
}
