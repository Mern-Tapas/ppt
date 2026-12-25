import { preload } from "react-dom";
import { Presentation } from "@/components/deck/Presentation";

export default function Page() {
  preload("/assets/photos/cover-street.jpg", { as: "image", fetchPriority: "high" });
  return <Presentation />;
}
