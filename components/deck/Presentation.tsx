"use client";

import { MotionConfig } from "motion/react";
import { useSyncExternalStore } from "react";
import { LangProvider } from "@/lib/i18n";
import { Deck } from "./Deck";

const noSubscription = () => () => {};

/** The deck renders in the browser only: its first state comes from the URL and localStorage. */
export function Presentation() {
  const inBrowser = useSyncExternalStore(noSubscription, () => true, () => false);
  if (!inBrowser) return null;
  return (
    <LangProvider>
      <MotionConfig reducedMotion="user">
        <Deck />
      </MotionConfig>
    </LangProvider>
  );
}
