import { NextResponse, type NextRequest } from "next/server";
import { checkBotId } from "botid/server";
import { notifyKimi, saveLead, sendConfirmation, validateLead } from "@/lib/leads";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!rateLimit(ip)) {
    return NextResponse.json({ ok: false, error: "rate" }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  // Honeypot filled, or submitted faster than a person could type: pretend success, store nothing.
  const tooFast = typeof body.elapsedMs === "number" && body.elapsedMs > 0 && body.elapsedMs < 1500;
  if ((typeof body.website === "string" && body.website.trim()) || tooFast) {
    console.warn("[leads] spam rejected", { honeypot: Boolean(body.website), tooFast });
    return NextResponse.json({ ok: true });
  }

  // BotID only works on Vercel deployments.
  const bot = process.env.VERCEL ? await checkBotId() : { isBot: false };
  if (bot.isBot) {
    console.warn("[leads] bot rejected");
    return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
  }

  const result = validateLead(body);
  if (!result.ok) {
    return NextResponse.json({ ok: false, error: "invalid", fields: result.fields }, { status: 400 });
  }
  const lead = result.lead;

  try {
    const { isNew } = await saveLead(lead);
    console.info("[leads] saved", { id: lead.id, type: lead.type, language: lead.language, isNew, source: lead.source });
  } catch (err) {
    console.error("[leads] save failed", lead.id, err);
    return NextResponse.json({ ok: false, error: "server" }, { status: 502 });
  }

  // Emails are best effort: the lead is already stored and the guide is on the confirmation page.
  const results = await Promise.allSettled([sendConfirmation(lead), notifyKimi(lead)]);
  results.forEach((r, i) => {
    if (r.status === "rejected") console.error(`[leads] ${i === 0 ? "confirmation" : "notification"} email failed`, lead.id, r.reason);
  });

  return NextResponse.json({ ok: true });
}
