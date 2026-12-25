import {
  BookOpen, Briefcase, CircleCheck, Clock, Globe, KeyRound, Lock, MessageCircle, Search, Send, Settings, TriangleAlert, Users, Zap,
  type LucideIcon,
} from "lucide-react";
import type { CSSProperties } from "react";

const icons: Record<string, LucideIcon> = {
  "book-open": BookOpen,
  briefcase: Briefcase,
  "circle-check": CircleCheck,
  clock: Clock,
  globe: Globe,
  "key-round": KeyRound,
  lock: Lock,
  "message-circle": MessageCircle,
  search: Search,
  send: Send,
  settings: Settings,
  "triangle-alert": TriangleAlert,
  users: Users,
  zap: Zap,
};

/** `name` is the icon name used in content.json. */
export function Icon({ name, size = 46, className, style }: { name: string; size?: number; className?: string; style?: CSSProperties }) {
  const Glyph = icons[name];
  if (!Glyph) throw new Error(`Icon "${name}" is not listed in components/ui/Icon.tsx`);
  return <Glyph size={size} className={className} style={{ flex: "none", ...style }} aria-hidden />;
}
