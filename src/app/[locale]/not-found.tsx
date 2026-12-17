import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function LocaleNotFound() {
  const t = useTranslations("notFound");

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-4xl flex-col justify-center px-6 py-24">
      <p className="editorial-caption">{t("code")}</p>
      <h1 className="editorial-display mt-4">
        {t("titlePrefix")}{" "}
        <span className="italic text-[var(--color-accent-text)]">
          {t("titleAccent")}
        </span>
        .
      </h1>
      <p className="mt-6 max-w-md text-[16px] leading-relaxed text-[var(--color-muted-foreground)]">
        {t("body")}
      </p>
      <div className="mt-10">
        <Link
          href="/"
          className="btn-editorial-primary inline-flex min-h-11 items-center gap-2 px-5 py-2.5 text-sm font-medium"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t("cta")}</span>
        </Link>
      </div>
    </section>
  );
}
