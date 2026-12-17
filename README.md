# Soy Kimi Fit — kimberlyvanessa.com

Personal-brand site for Kimi (Kimberly Vanessa). Next.js 16 (App Router), Tailwind CSS 4, hosted on Vercel (project `kim`). Bilingual: `/en/...` and `/es/...`.

The previous Kimberly Vanessa site is preserved at git tag `pre-soykimifit-2026-12-16`.

## Updating content

| What | Where |
| --- | --- |
| English copy (every page, forms, emails' page text, legal pages) | `content/en.ts` |
| Spanish copy (same shape as English; TypeScript enforces it) | `content/es.ts` |
| Social links, contact email, legal name, guide files, coaching status, photos | `lib/site.ts` |
| Photos | `public/images/` (then update the size in `lib/site.ts`) |
| Free guide PDF | `public/guides/` + `site.guide` in `lib/site.ts` (set `en` when an English PDF exists) |
| Confirmation email text | `lib/emails.ts` |
| URL slugs per language | `lib/i18n.ts` (`routes`) |
| Colors, fonts, spacing tokens | `app/globals.css` (`@theme`) |

Common changes:

- **TikTok handle changes:** edit `site.social.tiktok` in `lib/site.ts`.
- **English guide is ready:** add the PDF and cover to `public/`, set `site.guide.en`, and clear `guide.languageNote` / `guideThanks.languageNote` in `content/en.ts`.
- **Hide the transformation section:** set `showTransformation: false`.
- **Coaching launches:** `site.coaching.status` is the switch; update `coaching*` copy, and add pricing or checkout as a new route under `app/[lang]/coaching/`.

## Leads

Both forms post to `app/api/leads/route.ts`, which validates on the server, blocks spam (honeypot, timing, Vercel BotID, per-IP rate limit), then:

1. Creates or updates **one Resend contact per email** with properties: `lead_types` (guide, waitlist), `language`, `fitness_goal`, `training_experience`, `main_challenge`, `country`, `notes`, `marketing_consent` + `marketing_consent_at`, `guide_requested_at`, `waitlist_joined_at`, `source`, `utm_*`, `referrer`, `lead_id`.
2. Adds the contact to the **Free guide** or **Coaching waitlist** segment.
3. Emails the visitor (guide link or waitlist confirmation, in their language) and sends Kimi a notification.

To test the forms on production, use an address like `delivered+test@resend.dev`: the notification goes to Resend's test inbox instead of Kimi. Delete the test contact in Resend afterwards.

People who don't tick the marketing box are stored as `unsubscribed` so broadcasts skip them; an existing opt-in is never removed by a later form. To see or export leads: Resend dashboard → Audience → Contacts (filter by segment, export CSV).

ManyChat / Instagram: link to `https://kimberlyvanessa.com/es/guia-gratis?utm_source=manychat&utm_medium=dm&utm_campaign=regalo` so DM leads land in the same list. The Instagram bio link should be `https://kimberlyvanessa.com/?utm_source=instagram&utm_medium=social&utm_campaign=bio` (the root redirects by browser language and keeps the UTM tags).

## Environment variables (Vercel)

| Name | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API |
| `RESEND_FROM` | Sender address on the verified domain (`hello@kimberlyvanessa.com`) |
| `RESEND_REPLY_TO` | Where replies go |
| `RESEND_SEGMENT_GUIDE`, `RESEND_SEGMENT_WAITLIST` | Resend segment IDs |
| `LEAD_NOTIFY_EMAIL` | Optional; who gets new-lead notifications (defaults to `RESEND_REPLY_TO`) |
| `NEXT_PUBLIC_GA_ID` | Optional; GA4 measurement ID. When set, GA loads with consent mode and a small cookie notice |

## Analytics events

`page_view`, `language_switch`, `guide_cta_click`, `guide_form_start`, `generate_lead`, `guide_download`, `coaching_cta_click`, `coaching_form_start`, `coaching_waitlist_submit`, `social_link_click`. Events carry location and language only, never names or emails. Clicks are tracked from `data-track` attributes.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npx eslint .
```

## Deploying and rolling back

Pushing `main` deploys to production. To roll back instantly: `vercel rollback` (or Vercel dashboard → Deployments → Promote a previous deployment).
