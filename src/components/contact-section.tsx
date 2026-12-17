"use client";

import { ArrowDownToLine, Check, Copy, Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { useActionState, useState } from "react";
import {
  submitContactForm,
  type ContactActionState,
} from "@/app/actions/contact";
import { Reveal } from "@/components/reveal";
import { SocialLinks } from "@/components/social-icons";
import { PROFILE } from "@/data/portfolio";

const INITIAL_STATE: ContactActionState = { status: "idle" };

export function ContactSection() {
  const t = useTranslations("contact");
  const [state, formAction, isPending] = useActionState(
    submitContactForm,
    INITIAL_STATE
  );
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-8 border-t border-[var(--color-border)] py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          {/* Editorial Correspondence Sheet (Postcard Stationery — not a generic boxed form!) */}
          <div className="relative border border-[var(--color-border)] bg-[var(--color-surface)]/45 p-6 sm:p-10 md:p-12">
            {/* Corner registration crosshairs */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-1.5 -top-2.5 font-mono text-xs text-[var(--color-accent-text)]"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-1.5 -top-2.5 font-mono text-xs text-[var(--color-accent-text)]"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2.5 -left-1.5 font-mono text-xs text-[var(--color-accent-text)]"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2.5 -right-1.5 font-mono text-xs text-[var(--color-accent-text)]"
            >
              +
            </span>

            {/* Top Stationery Header + Postage Stamp Résumé CTA */}
            <div className="flex flex-wrap items-center justify-between gap-6 border-b border-[var(--color-border)] pb-6">
              <div>
                <h2 className="editorial-serif flex items-baseline gap-3 text-3xl text-[var(--color-foreground)] sm:text-4xl">
                  <span className="font-mono text-xs text-[var(--color-accent-text)]">
                    03
                  </span>
                  <span>{t("sectionName")}</span>
                </h2>
                <p className="mt-1 font-mono text-[10px] text-[var(--color-muted-foreground)]">
                  TO: {PROFILE.fullName.toUpperCase()} · YOGYAKARTA, ID
                </p>
              </div>

              {/* Perforated Postage-Stamp CV Download */}
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 border-2 border-dashed border-[var(--color-accent)] bg-[var(--color-background)] px-4 py-2.5 transition-colors hover:bg-[var(--color-accent-soft)]"
              >
                <div className="font-mono text-[10px] leading-tight">
                  <p className="uppercase tracking-widest text-[var(--color-accent-text)]">
                    RÉSUMÉ STAMP
                  </p>
                  <p className="mt-0.5 text-[var(--color-foreground)]">
                    Download PDF
                  </p>
                </div>
                <ArrowDownToLine
                  className="h-4 w-4 text-[var(--color-accent-text)] transition-transform group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="mt-10 grid gap-12 md:grid-cols-12">
              {/* Left Postcard Column */}
              <div className="flex flex-col justify-between md:col-span-5">
                <p className="text-[16px] leading-relaxed text-[var(--color-muted-foreground)]">
                  {t("subtitle")}
                </p>

                <div className="mt-8 border-t border-[var(--color-border)] pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-muted-foreground)]">
                    Direct Line
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="editorial-ulink editorial-serif text-2xl text-[var(--color-foreground)]"
                    >
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="inline-flex h-8 cursor-pointer items-center gap-1.5 border border-[var(--color-border)] bg-[var(--color-background)] px-2.5 font-mono text-[10px] text-[var(--color-foreground)] transition-colors hover:border-[var(--color-accent-text)]"
                    >
                      {copied ? (
                        <>
                          <Check
                            className="h-3 w-3 text-[var(--color-accent-text)]"
                            aria-hidden="true"
                          />
                          <span>{t("copied")}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          <span>{t("copyEmail")}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="mt-5">
                    <SocialLinks variant="stamps" />
                  </div>
                </div>
              </div>

              {/* Right Column: Ink-Ruled Stationery Form */}
              <div className="md:col-span-7 md:border-l md:border-[var(--color-border)] md:pl-10">
                {state.status === "success" ? (
                  <div className="py-10" role="status" aria-live="polite">
                    <p className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent-text)]">
                      ✓ Postmarked &amp; Received
                    </p>
                    <h3 className="editorial-serif mt-2 text-4xl text-[var(--color-foreground)]">
                      {t("form.successTitle")}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted-foreground)]">
                      {t("form.successBody")}
                    </p>
                  </div>
                ) : (
                  <form action={formAction} className="space-y-6" noValidate>
                    <input
                      type="text"
                      name="companyWebsite"
                      tabIndex={-1}
                      autoComplete="off"
                      className="hidden"
                      aria-hidden="true"
                    />

                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="editorial-caption mb-1.5 block"
                        >
                          {t("form.nameLabel")}
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          placeholder={t("form.namePlaceholder")}
                          aria-invalid={Boolean(state.fieldErrors?.name)}
                          className="w-full border-b border-[var(--color-border)] bg-transparent px-0 py-2 text-sm text-[var(--color-foreground)] placeholder:text-[var(--color-muted-foreground)]/65 focus:border-[var(--color-accent-text)] focus:outline-none"
                        />
                        {state.fieldErrors?.name && (
                          <p className="mt-1 text-xs text-[var(--color-destructive)]">
                            {state.fieldErrors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="editorial-caption mb-1.5 block"
                        >
                          {t("form.emailLabel")}
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          placeholder={t("form.emailPlaceholder")}
                          aria-invalid={Boolean(state.fieldErrors?.email)}
                          className="w-full border-b border-[var(--color-border)] bg-transparent px-0 py-2 text-sm text-[var(--color-foreground)] placeholder:text-[var(--color-muted-foreground)]/65 focus:border-[var(--color-accent-text)] focus:outline-none"
                        />
                        {state.fieldErrors?.email && (
                          <p className="mt-1 text-xs text-[var(--color-destructive)]">
                            {state.fieldErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="editorial-caption mb-1.5 block"
                      >
                        {t("form.subjectLabel")}
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        required
                        placeholder={t("form.subjectPlaceholder")}
                        aria-invalid={Boolean(state.fieldErrors?.subject)}
                        className="w-full border-b border-[var(--color-border)] bg-transparent px-0 py-2 text-sm text-[var(--color-foreground)] placeholder:text-[var(--color-muted-foreground)]/65 focus:border-[var(--color-accent-text)] focus:outline-none"
                      />
                      {state.fieldErrors?.subject && (
                        <p className="mt-1 text-xs text-[var(--color-destructive)]">
                          {state.fieldErrors.subject}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="editorial-caption mb-1.5 block"
                      >
                        {t("form.messageLabel")}
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={3}
                        required
                        placeholder={t("form.messagePlaceholder")}
                        aria-invalid={Boolean(state.fieldErrors?.message)}
                        className="w-full resize-y border-b border-[var(--color-border)] bg-transparent px-0 py-2 text-sm text-[var(--color-foreground)] placeholder:text-[var(--color-muted-foreground)]/65 focus:border-[var(--color-accent-text)] focus:outline-none"
                      />
                      {state.fieldErrors?.message && (
                        <p className="mt-1 text-xs text-[var(--color-destructive)]">
                          {state.fieldErrors.message}
                        </p>
                      )}
                    </div>

                    {state.status === "error" && state.message && (
                      <p
                        role="alert"
                        className="text-xs text-[var(--color-destructive)]"
                      >
                        {state.message}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <button
                        type="submit"
                        disabled={isPending}
                        className="btn-editorial-primary inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap px-6 py-2.5 text-sm font-medium disabled:opacity-60"
                      >
                        <span>
                          {isPending ? t("form.sending") : t("form.submit")}
                        </span>
                        <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <p className="font-mono text-[10px] text-[var(--color-muted-foreground)]">
                        {t("form.note")}
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
