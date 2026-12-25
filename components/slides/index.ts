import type { ComponentType } from "react";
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

/** The deck, in order. */
export const slides: { id: SlideId; Slide: ComponentType<SlideProps> }[] = [
  { id: "cover", Slide: Cover },
  { id: "what", Slide: What },
  { id: "changes", Slide: Changes },
  { id: "anonymity", Slide: Anonymity },
  { id: "ai", Slide: Ai },
  { id: "realtime", Slide: Realtime },
  { id: "control", Slide: Control },
  { id: "audit", Slide: Audit },
  { id: "progress", Slide: Progress },
  { id: "thanks", Slide: Thanks },
];
