import {
  Bell, BookOpen, Briefcase, Camera, CircleCheck, ClipboardList, Clock, Gauge, Globe, KeyRound, Lock, MessageCircle, Search, Send, Settings, Users, Zap,
  type LucideIcon,
} from "lucide-react";
import type { CSSProperties } from "react";

const icons: Record<string, LucideIcon> = {
  bell: Bell,
  "book-open": BookOpen,
  briefcase: Briefcase,
  camera: Camera,
  "circle-check": CircleCheck,
  "clipboard-list": ClipboardList,
  clock: Clock,
  gauge: Gauge,
  globe: Globe,
  "key-round": KeyRound,
  lock: Lock,
  "message-circle": MessageCircle,
  search: Search,
  send: Send,
  settings: Settings,
  users: Users,
  zap: Zap,
};

/** `name` is the icon name used in content.json. */
export function Icon({ name, size = 46, className, style }: { name: string; size?: number; className?: string; style?: CSSProperties }) {
  const Glyph = icons[name];
  if (!Glyph) throw new Error(`Icon "${name}" is not listed in components/ui/Icon.tsx`);
  return <Glyph size={size} className={className} style={{ flex: "none", ...style }} aria-hidden />;
}
