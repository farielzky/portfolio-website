import { useTranslations } from "next-intl";
import { SocialLinks } from "@/components/social-icons";

export function SiteFooter() {
  const t = useTranslations("footer");

  /* Extra pb-24 leaves clean breathing room above the Floating Bottom Dock */
  return (
    <footer className="border-t border-[var(--color-border)] pb-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 font-mono text-[11px] text-[var(--color-muted-foreground)] sm:flex-row sm:items-center sm:justify-between">
        <span>{t("copyright")}</span>
        <SocialLinks variant="footer" />
        <span>{t("madeIn")}</span>
      </div>
    </footer>
  );
}
