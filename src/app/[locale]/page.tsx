import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ContactSection } from "@/components/contact-section";
import { GithubActivitySection } from "@/components/github-activity-section";
import { HeroSection } from "@/components/hero-section";
import { WorkIndexSection } from "@/components/work-index-section";
import { routing } from "@/i18n/routing";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);

  return (
    <>
      <HeroSection locale={locale} />
      <WorkIndexSection locale={locale} />
      <GithubActivitySection locale={locale} />
      <ContactSection />
    </>
  );
}
