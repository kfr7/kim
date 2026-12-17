import "server-only";
import { randomUUID } from "node:crypto";
import en from "@/content/en";
import { site, guideFor } from "./site";
import type { Locale } from "./i18n";
import { confirmationEmail, notificationEmail } from "./emails";

export type LeadType = "guide" | "waitlist";

export type Lead = {
  id: string;
  type: LeadType;
  name: string;
  email: string;
  language: Locale;
  goal?: string;
  experience?: string;
  challenge?: string;
  country?: string;
  notes?: string;
  marketingConsent: boolean;
  submittedAt: string;
  source?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  referrer?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clean = (v: unknown, max = 200) =>
  typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "";
const oneOf = (v: unknown, allowed: Record<string, string>) => {
  const s = clean(v, 40);
  return s && s in allowed ? s : "";
};

export type ValidationResult =
  | { ok: true; lead: Lead }
  | { ok: false; fields: Record<string, "required" | "email"> };

/** Server-side validation. Never trusts the browser. */
export function validateLead(body: Record<string, unknown>): ValidationResult {
  const type: LeadType = body.type === "waitlist" ? "waitlist" : "guide";
  const fields: Record<string, "required" | "email"> = {};
  const nameKey = type === "guide" ? "firstName" : "fullName";
  const name = clean(body[nameKey], type === "guide" ? 80 : 120);
  if (!name) fields[nameKey] = "required";
  const email = clean(body.email, 200).toLowerCase();
  if (!email) fields.email = "required";
  else if (!EMAIL_RE.test(email)) fields.email = "email";
  const language = body.language === "es" ? "es" : body.language === "en" ? "en" : "";
  if (!language) fields.language = "required";

  const f = en.form;
  const goal = oneOf(body.goal, f.goals);
  const experience = oneOf(body.experience, f.experiences);
  const challenge = oneOf(body.challenge, f.challenges);
  if (type === "waitlist") {
    if (!goal) fields.goal = "required";
    if (!experience) fields.experience = "required";
    if (!challenge) fields.challenge = "required";
  }
  if (Object.keys(fields).length) return { ok: false, fields };

  const utm_source = clean(body.utm_source, 100);
  return {
    ok: true,
    lead: {
      id: randomUUID(),
      type,
      name,
      email,
      language: language as Locale,
      goal: goal || undefined,
      experience: experience || undefined,
      challenge: challenge || undefined,
      country: type === "waitlist" ? clean(body.country, 80) || undefined : undefined,
      notes: type === "waitlist" ? clean(body.notes, 1000) || undefined : undefined,
      marketingConsent: body.marketingConsent === true,
      submittedAt: new Date().toISOString(),
      source: utm_source || clean(body.referrer, 120) || "direct",
      utm_source: utm_source || undefined,
      utm_medium: clean(body.utm_medium, 100) || undefined,
      utm_campaign: clean(body.utm_campaign, 100) || undefined,
      utm_content: clean(body.utm_content, 100) || undefined,
      referrer: clean(body.referrer, 120) || undefined,
    },
  };
}

/* ---------------------------- Resend contacts ---------------------------- */

const API = "https://api.resend.com";

async function resend(path: string, init: RequestInit = {}) {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY is not set");
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", ...init.headers },
    cache: "no-store",
  });
  const text = await res.text();
  let json: Record<string, unknown> = {};
  try {
    json = JSON.parse(text);
  } catch {}
  return { status: res.status, ok: res.ok, json, text };
}

function splitName(full: string) {
  const parts = full.split(/\s+/);
  return { first: parts[0] ?? "", last: parts.slice(1).join(" ") };
}

/**
 * Create or update the contact in Resend (one contact per email), tag it with
 * the lead details and add it to the matching segment. Existing consent is
 * never downgraded or upgraded without an explicit opt-in.
 */
export async function saveLead(lead: Lead) {
  const encoded = encodeURIComponent(lead.email);
  const existing = await resend(`/contacts/${encoded}`);
  if (!existing.ok && existing.status !== 404) {
    throw new Error(`Resend lookup failed (${existing.status}): ${existing.text}`);
  }
  const prev = (existing.ok ? existing.json.properties : {}) as Record<string, { value?: string }> | undefined;
  const prevTypes = (prev?.lead_types?.value ?? "").split(",").filter(Boolean);
  const leadTypes = Array.from(new Set([...prevTypes, lead.type])).join(",");
  const { first, last } = splitName(lead.name);

  const properties: Record<string, string> = {
    lead_types: leadTypes,
    language: lead.language,
    source: prev?.source?.value || lead.source || "",
  };
  if (!prev?.lead_id?.value) properties.lead_id = lead.id;
  if (lead.goal) properties.fitness_goal = lead.goal;
  if (lead.experience) properties.training_experience = lead.experience;
  if (lead.challenge) properties.main_challenge = lead.challenge;
  if (lead.country) properties.country = lead.country;
  if (lead.notes) properties.notes = lead.notes;
  if (lead.type === "guide") properties.guide_requested_at = lead.submittedAt;
  if (lead.type === "waitlist") properties.waitlist_joined_at = lead.submittedAt;
  if (lead.marketingConsent) {
    properties.marketing_consent = "yes";
    properties.marketing_consent_at = lead.submittedAt;
  } else if (!existing.ok) {
    properties.marketing_consent = "no";
  }
  // First-touch campaign attribution is kept; fill it only if missing.
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "referrer"] as const) {
    if (lead[k] && !prev?.[k]?.value) properties[k] = lead[k]!;
  }

  let contactId: string;
  if (existing.ok) {
    contactId = String(existing.json.id);
    const patch: Record<string, unknown> = { first_name: first, properties };
    if (last) patch.last_name = last;
    if (lead.marketingConsent) patch.unsubscribed = false;
    const r = await resend(`/contacts/${encoded}`, { method: "PATCH", body: JSON.stringify(patch) });
    if (!r.ok) throw new Error(`Resend update failed (${r.status}): ${r.text}`);
  } else {
    const r = await resend(`/contacts`, {
      method: "POST",
      body: JSON.stringify({
        email: lead.email,
        first_name: first,
        last_name: last || undefined,
        unsubscribed: !lead.marketingConsent,
        properties,
      }),
    });
    if (!r.ok) throw new Error(`Resend create failed (${r.status}): ${r.text}`);
    contactId = String(r.json.id);
  }

  const segment = lead.type === "guide" ? process.env.RESEND_SEGMENT_GUIDE : process.env.RESEND_SEGMENT_WAITLIST;
  if (segment) {
    const r = await resend(`/contacts/${contactId}/segments/${segment}`, { method: "POST" });
    if (!r.ok) console.error("[leads] segment add failed", r.status, r.text);
  }
  return { contactId, isNew: !existing.ok };
}

/* -------------------------------- Emails -------------------------------- */

async function sendEmail(payload: Record<string, unknown>) {
  const r = await resend("/emails", { method: "POST", body: JSON.stringify(payload) });
  if (!r.ok) throw new Error(`Resend email failed (${r.status}): ${r.text}`);
}

const from = () => `Kimi · Soy Kimi Fit <${process.env.RESEND_FROM ?? "hello@kimberlyvanessa.com"}>`;

export async function sendConfirmation(lead: Lead) {
  const guide = guideFor(lead.language);
  const { subject, html, text } = confirmationEmail(lead, {
    guideUrl: `${site.url}${guide.file}`,
    siteUrl: site.url,
    instagramUrl: site.social.instagram.url,
  });
  await sendEmail({
    from: from(),
    to: lead.email,
    reply_to: process.env.RESEND_REPLY_TO ?? site.email,
    subject,
    html,
    text,
  });
}

export async function notifyKimi(lead: Lead) {
  // Test submissions (Resend's test inbox domain) never reach Kimi.
  const isTest = lead.email.endsWith("@resend.dev");
  const to = isTest ? "delivered@resend.dev" : (process.env.LEAD_NOTIFY_EMAIL ?? process.env.RESEND_REPLY_TO ?? site.email);
  const { subject, html, text } = notificationEmail(lead);
  await sendEmail({ from: from(), to, reply_to: lead.email, subject, html, text });
}
