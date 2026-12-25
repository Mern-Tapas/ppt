"use client";

import { useCallback, useEffect, useReducer } from "react";

type State = { index: number; leaving: number | null; dir: 1 | -1 };
type Action = { to: number } | { by: 1 | -1 } | "settled";

const fromHash = () => Number(/^#\/(\d+)$/.exec(location.hash)?.[1] ?? 1) - 1;

/** Which slide shows, which one is leaving and in which direction. Client only: reads the URL hash. */
export function useDeck(count: number) {
  const clamp = (n: number) => Math.min(Math.max(n, 0), count - 1);

  const [state, dispatch] = useReducer(
    (s: State, a: Action): State => {
      if (a === "settled") return { ...s, leaving: null };
      const index = clamp("to" in a ? a.to : s.index + a.by);
      // A press during a transition replaces it: the slide on its way in becomes the one that leaves.
      return index === s.index ? s : { index, leaving: s.index, dir: index > s.index ? 1 : -1 };
    },
    null,
    (): State => ({ index: clamp(fromHash()), leaving: null, dir: 1 }),
  );

  useEffect(() => {
    // replaceState: the browser's Back button leaves the deck instead of stepping through every slide.
    history.replaceState(null, "", `#/${state.index + 1}`);
  }, [state.index]);

  useEffect(() => {
    const onHash = () => dispatch({ to: fromHash() });
    addEventListener("hashchange", onHash);
    return () => removeEventListener("hashchange", onHash);
  }, []);

  return {
    ...state,
    goTo: useCallback((to: number) => dispatch({ to }), []),
    step: useCallback((by: 1 | -1) => dispatch({ by }), []),
    settled: useCallback(() => dispatch("settled"), []),
  };
}
