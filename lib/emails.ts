import "server-only";
import en from "@/content/en";
import type { Lead } from "./leads";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const copy = {
  en: {
    guide: {
      subject: "Your free guide: A Week With Me at the Gym",
      hi: (n: string) => `Hi ${n},`,
      body: [
        "Thank you for downloading my free four-day workout guide. Here it is, ready whenever you are:",
      ],
      button: "Download the guide (PDF)",
      note: "The guide is currently written in Spanish. An English version is coming soon.",
      after: [
        "Pick the days that fit your week. You don't need to do all four to make progress. Start with a weight that makes the last two reps challenging while keeping good form.",
        "I'm so happy you're starting this journey.",
      ],
    },
    waitlist: {
      subject: "You're on the Soy Kimi Fit coaching waitlist",
      hi: (n: string) => `Hi ${n},`,
      body: [
        "You're on the list! Thank you for your interest in Soy Kimi Fit coaching.",
        "I'm still building the program, and I'll share more information with you when it's ready to launch.",
      ],
      button: "",
      note: "",
      after: ["In the meantime, follow along on Instagram for workouts and my day-to-day."],
    },
    sign: "With love, Kimi ♡",
    footer: "You're receiving this email because you signed up at",
    instagram: "Follow @soykimifit",
  },
  es: {
    guide: {
      subject: "Tu guía gratis: Una semana conmigo en el gym",
      hi: (n: string) => `¡Hola, ${n}!`,
      body: ["Gracias por descargar mi guía gratuita de cuatro días de entrenamiento. Aquí la tienes, lista para cuando quieras:"],
      button: "Descargar la guía (PDF)",
      note: "",
      after: [
        "Elige los días que mejor se adapten a tu semana. No necesitas hacer los cuatro para avanzar. Elige un peso que haga difíciles las últimas dos repeticiones sin perder la técnica.",
        "Me hace muy feliz que empieces este camino.",
      ],
    },
    waitlist: {
      subject: "Ya estás en la lista de espera del coaching de Soy Kimi Fit",
      hi: (n: string) => `¡Hola, ${n}!`,
      body: [
        "¡Ya estás en la lista! Gracias por tu interés en el coaching de Soy Kimi Fit.",
        "Todavía estoy construyendo el programa y te compartiré más información cuando esté listo para su lanzamiento.",
      ],
      button: "",
      note: "",
      after: ["Mientras tanto, acompáñame en Instagram para ver mis entrenamientos y mi día a día."],
    },
    sign: "Con cariño, Kimi ♡",
    footer: "Recibes este correo porque te registraste en",
    instagram: "Sigue a @soykimifit",
  },
};

function layout(inner: string, lang: "en" | "es") {
  return `<!DOCTYPE html><html lang="${lang}"><body style="margin:0;background:#FFF9F6;">
<div style="max-width:560px;margin:0 auto;padding:40px 24px;font-family:Montserrat,Helvetica,Arial,sans-serif;color:#503C37;font-size:16px;line-height:1.65;">
<p style="font-family:Georgia,'Times New Roman',serif;letter-spacing:4px;font-size:14px;font-weight:bold;margin:0 0 28px;">SOY KIMI FIT</p>
${inner}
</div></body></html>`;
}

export function confirmationEmail(
  lead: Lead,
  links: { guideUrl: string; siteUrl: string; instagramUrl: string },
) {
  const c = copy[lead.language];
  const t = lead.type === "guide" ? c.guide : c.waitlist;
  const first = lead.name.split(/\s+/)[0];
  const p = (s: string) => `<p style="margin:0 0 16px;">${esc(s)}</p>`;
  const button = t.button
    ? `<p style="margin:24px 0;"><a href="${esc(links.guideUrl)}" style="display:inline-block;background:#965B6D;color:#ffffff;text-decoration:none;font-weight:600;padding:14px 24px;border-radius:10px;">${esc(t.button)}</a></p>${t.note ? `<p style="margin:0 0 16px;font-size:14px;color:#806762;">${esc(t.note)}</p>` : ""}`
    : "";
  const html = layout(
    `${p(t.hi(first))}${t.body.map(p).join("")}${button}${t.after.map(p).join("")}
<p style="margin:24px 0 4px;font-family:Georgia,serif;font-style:italic;font-size:18px;">Strong Body, Soft Energy.</p>
<p style="margin:0 0 24px;">${esc(c.sign)}</p>
<p style="margin:0 0 32px;"><a href="${esc(links.instagramUrl)}" style="color:#965B6D;">${esc(c.instagram)}</a></p>
<p style="margin:0;font-size:12px;color:#806762;border-top:1px solid #EBD7D9;padding-top:16px;">${esc(c.footer)} <a href="${esc(links.siteUrl)}" style="color:#806762;">${esc(links.siteUrl.replace(/^https?:\/\//, ""))}</a>.</p>`,
    lead.language,
  );
  const text = [
    t.hi(first),
    "",
    ...t.body,
    ...(t.button ? ["", `${t.button}: ${links.guideUrl}`, t.note].filter(Boolean) : []),
    "",
    ...t.after,
    "",
    "Strong Body, Soft Energy.",
    c.sign,
    "",
    `${c.instagram}: ${links.instagramUrl}`,
  ].join("\n");
  return { subject: t.subject, html, text };
}

export function notificationEmail(lead: Lead) {
  const f = en.form;
  const label = lead.type === "guide" ? "Free guide" : "Coaching waitlist";
  const rows: [string, string | undefined][] = [
    ["Type", label],
    ["Name", lead.name],
    ["Email", lead.email],
    ["Language", lead.language === "es" ? "Spanish" : "English"],
    ["Goal", lead.goal ? f.goals[lead.goal as keyof typeof f.goals] : undefined],
    ["Experience", lead.experience ? f.experiences[lead.experience as keyof typeof f.experiences] : undefined],
    ["Main challenge", lead.challenge ? f.challenges[lead.challenge as keyof typeof f.challenges] : undefined],
    ["Country / time zone", lead.country],
    ["Notes", lead.notes],
    ["Marketing emails", lead.marketingConsent ? "Yes, opted in" : "No"],
    ["Source", lead.source],
    ["Campaign", [lead.utm_source, lead.utm_medium, lead.utm_campaign, lead.utm_content].filter(Boolean).join(" / ") || undefined],
    ["Submitted", new Date(lead.submittedAt).toLocaleString("en-US", { timeZone: "America/Los_Angeles" }) + " PT"],
    ["Lead ID", lead.id],
  ];
  const present = rows.filter(([, v]) => v);
  const html = layout(
    `<p style="margin:0 0 16px;font-size:18px;"><strong>New ${esc(label.toLowerCase())} signup</strong></p>
<table style="border-collapse:collapse;width:100%;font-size:14px;">${present
      .map(
        ([k, v]) =>
          `<tr><td style="padding:8px 12px 8px 0;color:#806762;vertical-align:top;white-space:nowrap;">${esc(k)}</td><td style="padding:8px 0;">${esc(v!)}</td></tr>`,
      )
      .join("")}</table>
<p style="margin:24px 0 0;font-size:12px;color:#806762;">All leads are saved as contacts in Resend (Audience → Contacts), where they can be filtered and exported to CSV.</p>`,
    "en",
  );
  const text = present.map(([k, v]) => `${k}: ${v}`).join("\n");
  return { subject: `New ${label.toLowerCase()} signup: ${lead.name}`, html, text };
}
