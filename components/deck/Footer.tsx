import { Img } from "@/components/ui/Img";
import { footer } from "@/lib/content";
import { T } from "@/lib/i18n";
import { ui } from "@/lib/ui-text";

const darkThemes = ["photo", "dark", "violet", "violet-photo"];

function Bar({ dark = false }: { dark?: boolean }) {
  return (
    <div className="foot-bar" data-dark={dark || undefined} aria-hidden={dark || undefined}>
      <div className="flex items-center gap-5">
        <Img src="logos/indore-police-logo.png" alt={ui.policeLogo} width={76} height={76} fit="contain" />
        <p className="text-[31px] font-semibold"><T t={footer.left} /></p>
      </div>
      <div className="flex items-center gap-5 text-right">
        <div>
          <p className="text-[24px]" style={{ color: dark ? "var(--text-soft-on-dark)" : "var(--text-soft)" }}><T t={footer.rightSmall} /></p>
          <p className="text-[31px] font-semibold"><T t={footer.rightBold} /></p>
        </div>
        <Img src="logos/techfox-logo.png" alt={ui.techFoxLogo} width={76} height={76} fit="contain" />
      </div>
    </div>
  );
}

/** The dark bar lies over the light one and fades, so a theme change animates opacity only. */
export function Footer({ theme }: { theme: string }) {
  return (
    <footer className="foot" data-tone={darkThemes.includes(theme) ? "dark" : "light"}>
      <Bar />
      <Bar dark />
    </footer>
  );
}
