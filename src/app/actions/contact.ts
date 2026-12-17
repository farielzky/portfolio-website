"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { PROFILE } from "@/data/portfolio";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter at least 2 characters.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  subject: z
    .string()
    .trim()
    .min(2, "Please add a brief topic.")
    .max(140),
  message: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters.")
    .max(2500),
  companyWebsite: z.string().max(0).optional(), // hidden honeypot
});

export interface ContactActionState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<"name" | "email" | "subject" | "message", string>>;
}

// Lightweight per-IP rate limit (5 messages per 10 minutes) for local/single-instance runtime
const recentSubmissions = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const timestamps = (recentSubmissions.get(key) ?? []).filter(
    (ts) => now - ts < WINDOW_MS
  );
  if (timestamps.length >= MAX_REQUESTS) {
    recentSubmissions.set(key, timestamps);
    return true;
  }
  timestamps.push(now);
  recentSubmissions.set(key, timestamps);
  return false;
}

export async function submitContactForm(
  _prevState: ContactActionState,
  formData: FormData
): Promise<ContactActionState> {
  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    subject: String(formData.get("subject") ?? ""),
    message: String(formData.get("message") ?? ""),
    companyWebsite: String(formData.get("companyWebsite") ?? ""),
  };

  // Silently accept honeypot trips without sending mail
  if (raw.companyWebsite.trim().length > 0) {
    return { status: "success" };
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: ContactActionState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof NonNullable<
        ContactActionState["fieldErrors"]
      >;
      if (key && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return {
      status: "error",
      fieldErrors,
    };
  }

  const hdrs = await headers();
  const ip =
    hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    hdrs.get("x-real-ip") ||
    "local";

  if (isRateLimited(ip)) {
    return {
      status: "error",
      message: "Too many messages sent recently. Please try again in a few minutes.",
    };
  }

  const { name, email, subject, message } = parsed.data;
  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || PROFILE.email;

  if (resendKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Fariel Portfolio <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject} — ${name}`,
          text: `From: ${name} <${email}>\nTopic: ${subject}\n\n${message}`,
        }),
      });

      if (!res.ok) {
        return {
          status: "error",
          message: "Email service rejected the request. Please email directly.",
        };
      }
    } catch {
      return {
        status: "error",
        message: "Unable to reach email service. Please email directly.",
      };
    }
  } else {
    // Local dev mode: log cleanly to server console
    console.info("[Portfolio Contact — Local Mode]", {
      to: toEmail,
      from: `${name} <${email}>`,
      subject,
      message,
    });
  }

  return { status: "success" };
}
