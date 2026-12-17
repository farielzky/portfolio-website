import { ArrowUpRight } from "lucide-react";
import type { SVGProps } from "react";
import { PROFILE } from "@/data/portfolio";

type IconProps = SVGProps<SVGSVGElement>;

/** Cohesive 1.65px editorial ink line-art logos matching Paper/Black + Botanical Sage */
export function GitHubIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    </svg>
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="3.5" />
      <path d="M8 11v5" />
      <path d="M8 8v.01" />
      <path d="M12 16v-5" />
      <path d="M16 16v-3a2 2 0 0 0-4 0" />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.65" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function EmailIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

const SOCIALS = [
  {
    id: "github",
    label: "GitHub",
    handle: "@farielzky",
    href: PROFILE.github,
    external: true,
    Icon: GitHubIcon,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "/in/farielzaky",
    href: PROFILE.linkedin,
    external: true,
    Icon: LinkedInIcon,
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: PROFILE.instagramHandle,
    href: PROFILE.instagram,
    external: true,
    Icon: InstagramIcon,
  },
  {
    id: "email",
    label: "Email",
    handle: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    external: false,
    Icon: EmailIcon,
  },
] as const;

export function SocialLinks({
  variant = "stamps",
}: {
  variant?: "stamps" | "footer";
}) {
  if (variant === "footer") {
    return (
      <div className="flex flex-wrap items-center gap-4 sm:gap-5">
        {SOCIALS.map(({ id, label, href, external, Icon }) => (
          <a
            key={id}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            aria-label={label}
            className="group inline-flex items-center gap-1.5 transition-colors hover:text-[var(--color-accent-text)]"
          >
            <Icon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            <span>{label}</span>
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {SOCIALS.map(({ id, label, handle, href, external, Icon }) => (
        <a
          key={id}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          title={`${label} — ${handle}`}
          className="group inline-flex items-center gap-2 border border-[var(--color-border)] bg-[var(--color-surface-elevated)]/85 py-1.5 pl-1.5 pr-3 font-mono text-[11px] text-[var(--color-foreground)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-accent-text)] hover:shadow-xs"
        >
          <span className="grid h-6 w-6 place-items-center border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-foreground)] transition-colors duration-200 group-hover:border-[var(--color-accent-text)] group-hover:bg-[var(--color-accent-text)] group-hover:text-[var(--color-on-accent)]">
            <Icon className="h-3.5 w-3.5" />
          </span>
          <span className="transition-colors group-hover:text-[var(--color-accent-text)]">
            {label}
          </span>
          <ArrowUpRight
            className="h-3 w-3 text-[var(--color-muted-foreground)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--color-accent-text)]"
            aria-hidden="true"
          />
        </a>
      ))}
    </div>
  );
}
