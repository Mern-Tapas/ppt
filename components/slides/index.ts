import { memo, type ComponentType } from "react";
import type { SlideId } from "@/lib/content";
import type { SlideProps } from "@/lib/motion";
import Cover from "./01-cover";
import What from "./02-what";
import Changes from "./03-changes";
import Anonymity from "./04-anonymity";
import Ai from "./05-ai";
import Realtime from "./06-realtime";
import Control from "./07-control";
import Audit from "./08-audit";
import Progress from "./09-progress";
import Thanks from "./10-thanks";

/** The deck, in order. `memo`: a key press renders the two slides that change, not all ten. */
export const slides: { id: SlideId; Slide: ComponentType<SlideProps> }[] = [
  { id: "cover", Slide: memo(Cover) },
  { id: "what", Slide: memo(What) },
  { id: "changes", Slide: memo(Changes) },
  { id: "anonymity", Slide: memo(Anonymity) },
  { id: "ai", Slide: memo(Ai) },
  { id: "realtime", Slide: memo(Realtime) },
  { id: "control", Slide: memo(Control) },
  { id: "audit", Slide: memo(Audit) },
  { id: "progress", Slide: memo(Progress) },
  { id: "thanks", Slide: memo(Thanks) },
];
