import { useLang } from "@/lib/i18n";
import { ui } from "@/lib/ui-text";

/** Masked: the person who gives the tip */
export function CitizenAvatar() {
  const { tr } = useLang();
  return (
    <svg role="img" aria-label={tr(ui.citizenIcon)} width="120" height="120" viewBox="0 0 120 120">
      <circle cx="60" cy="60" r="60" fill="#ECE3FC" />
      <path d="M20 106 Q24 78 60 76 Q96 78 100 106 A60 60 0 0 1 20 106Z" fill="#5E31BE" />
      <circle cx="60" cy="50" r="23" fill="#5E31BE" />
      <rect x="36" y="42" width="48" height="15" rx="7" fill="#17131F" />
      <circle cx="50" cy="49.5" r="4" fill="#FFF" />
      <circle cx="70" cy="49.5" r="4" fill="#FFF" />
    </svg>
  );
}

/** The police officer who receives it */
export function OfficerAvatar() {
  const { tr } = useLang();
  return (
    <svg role="img" aria-label={tr(ui.officerIcon)} width="120" height="120" viewBox="0 0 120 120">
      <circle cx="60" cy="60" r="60" fill="#3A2A66" />
      <path d="M20 106 Q24 82 60 80 Q96 82 100 106 A60 60 0 0 1 20 106Z" fill="#C9A66B" />
      <circle cx="60" cy="60" r="20" fill="#F0D2AE" />
      <path d="M22 44 Q60 14 98 44 L94 58 Q60 46 26 58 Z" fill="#C9A66B" />
      <path d="M26 58 Q60 46 94 58 L90 66 Q60 55 30 66 Z" fill="#7A1F1F" />
      <circle cx="60" cy="43" r="6" fill="#7A1F1F" />
    </svg>
  );
}
