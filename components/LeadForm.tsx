"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import type { Dictionary } from "@/content/en";
import { href, type Locale } from "@/lib/i18n";
import { getAttribution, track } from "@/lib/analytics";

type LeadType = "guide" | "waitlist";
type T = Dictionary["form"];
type Errors = Partial<Record<string, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
        {optional && <span className="font-normal text-taupe"> ({optional})</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-[#a3343f]">
          {error}
        </p>
      )}
    </div>
  );
}

function Select({
  id,
  name,
  options,
  placeholder,
  error,
  required,
  defaultValue = "",
}: {
  id: string;
  name: string;
  options: Record<string, string>;
  placeholder: string;
  error?: string;
  required?: boolean;
  defaultValue?: string;
}) {
  return (
    <select
      id={id}
      name={name}
      className="field"
      defaultValue={defaultValue}
      required={required}
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? `${id}-error` : undefined}
    >
      <option value="" disabled={required}>
        {placeholder}
      </option>
      {Object.entries(options).map(([value, label]) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </select>
  );
}

export function LeadForm({ type, lang, t }: { type: LeadType; lang: Locale; t: T }) {
  const router = useRouter();
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [sending, setSending] = useState(false);
  const started = useRef(false);
  const startedAt = useRef(0);
  const summaryRef = useRef<HTMLDivElement>(null);
  const isGuide = type === "guide";

  function onFocus() {
    if (started.current) return;
    started.current = true;
    startedAt.current = Date.now();
    track(isGuide ? "guide_form_start" : "coaching_form_start", { language: lang });
  }

  function validate(data: FormData): Errors {
    const e: Errors = {};
    const nameKey = isGuide ? "firstName" : "fullName";
    if (!String(data.get(nameKey) ?? "").trim()) e[nameKey] = t.errors.required;
    const email = String(data.get("email") ?? "").trim();
    if (!email) e.email = t.errors.required;
    else if (!EMAIL_RE.test(email)) e.email = t.errors.email;
    if (!data.get("language")) e.language = t.errors.required;
    if (!isGuide) {
      for (const k of ["goal", "experience", "challenge"]) if (!data.get(k)) e[k] = t.errors.required;
    }
    return e;
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (sending) return;
    const form = ev.currentTarget;
    const data = new FormData(form);
    const errs = validate(data);
    setErrors(errs);
    setFormError("");
    if (Object.keys(errs).length) {
      requestAnimationFrame(() => {
        const first = form.querySelector<HTMLElement>("[aria-invalid='true']");
        first?.focus();
      });
      return;
    }
    setSending(true);
    const body = {
      type,
      ...Object.fromEntries(data.entries()),
      marketingConsent: data.get("marketingConsent") === "on",
      siteLanguage: lang,
      elapsedMs: startedAt.current ? Date.now() - startedAt.current : 0,
      ...getAttribution(),
    };
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        if (json.fields) {
          const fe: Errors = {};
          for (const [k, v] of Object.entries(json.fields as Record<string, string>))
            fe[k] = v === "email" ? t.errors.email : t.errors.required;
          setErrors(fe);
        }
        setFormError(res.status === 429 ? t.errors.rate : json.fields ? t.errors.summary : t.errors.server);
        setSending(false);
        requestAnimationFrame(() => summaryRef.current?.focus());
        return;
      }
      if (isGuide) track("generate_lead", { lead_type: "guide", language: String(data.get("language")) });
      else track("coaching_waitlist_submit", { lead_type: "waitlist", language: String(data.get("language")) });
      router.push(href(lang, isGuide ? "guideThanks" : "coachingThanks"));
    } catch {
      setFormError(t.errors.network);
      setSending(false);
      requestAnimationFrame(() => summaryRef.current?.focus());
    }
  }

  const invalid = (k: string) =>
    errors[k] ? { "aria-invalid": true as const, "aria-describedby": `${id(k)}-error` } : {};

  return (
    <form noValidate onSubmit={onSubmit} onFocus={onFocus} className="space-y-5">
      <div ref={summaryRef} tabIndex={-1} aria-live="assertive" className="outline-none">
        {formError && (
          <p role="alert" className="rounded-[0.625rem] border border-[#a3343f]/30 bg-[#a3343f]/[0.06] px-4 py-3 text-sm font-medium text-[#8c2a34]">
            {formError}
          </p>
        )}
      </div>

      {isGuide ? (
        <Field id={id("firstName")} label={t.firstName} error={errors.firstName}>
          <input id={id("firstName")} name="firstName" autoComplete="given-name" maxLength={80} className="field" required {...invalid("firstName")} />
        </Field>
      ) : (
        <Field id={id("fullName")} label={t.fullName} error={errors.fullName}>
          <input id={id("fullName")} name="fullName" autoComplete="name" maxLength={120} className="field" required {...invalid("fullName")} />
        </Field>
      )}

      <Field id={id("email")} label={t.email} error={errors.email}>
        <input
          id={id("email")}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="off"
          spellCheck={false}
          maxLength={200}
          className="field"
          required
          {...invalid("email")}
        />
      </Field>

      <Field id={id("language")} label={t.language} error={errors.language}>
        <Select id={id("language")} name="language" options={t.languages} placeholder={t.choose} defaultValue={lang} required error={errors.language} />
      </Field>

      <Field id={id("goal")} label={t.goal} optional={isGuide ? t.optional : undefined} error={errors.goal}>
        <Select id={id("goal")} name="goal" options={t.goals} placeholder={t.choose} required={!isGuide} error={errors.goal} />
      </Field>

      {!isGuide && (
        <>
          <Field id={id("experience")} label={t.experience} error={errors.experience}>
            <Select id={id("experience")} name="experience" options={t.experiences} placeholder={t.choose} required error={errors.experience} />
          </Field>
          <Field id={id("challenge")} label={t.challenge} error={errors.challenge}>
            <Select id={id("challenge")} name="challenge" options={t.challenges} placeholder={t.choose} required error={errors.challenge} />
          </Field>
          <Field id={id("country")} label={t.country} optional={t.optional}>
            <input id={id("country")} name="country" autoComplete="country-name" maxLength={80} className="field" />
          </Field>
          <Field id={id("notes")} label={t.notes} optional={t.optional}>
            <textarea id={id("notes")} name="notes" rows={3} maxLength={1000} className="field resize-y" />
          </Field>
        </>
      )}

      {/* Honeypot: hidden from people, tempting for bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="flex cursor-pointer gap-3 text-sm leading-relaxed">
        <input type="checkbox" name="marketingConsent" className="mt-1 h-5 w-5 shrink-0 accent-plum" />
        <span>{t.marketing}</span>
      </label>

      <button type="submit" disabled={sending} className="btn btn-primary w-full disabled:cursor-wait disabled:opacity-70">
        {sending ? t.sending : isGuide ? t.submitGuide : t.submitWaitlist}
      </button>

      <p className="text-xs leading-relaxed text-taupe">
        {isGuide ? t.privacyGuide : t.privacyWaitlist}{" "}
        <Link href={href(lang, "privacy")} className="underline underline-offset-2 hover:text-espresso">
          {t.privacyLink}
        </Link>
        .
      </p>
    </form>
  );
}
