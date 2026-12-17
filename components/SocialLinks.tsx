import { site } from "@/lib/site";
import { InstagramIcon, MailIcon, TikTokIcon } from "./Icons";

export function SocialLinks({
  labels,
  variant = "buttons",
  location,
}: {
  labels: { instagram: string; tiktok: string; email: string };
  variant?: "buttons" | "plain";
  location: string;
}) {
  const links = [
    { key: "instagram", label: labels.instagram, detail: site.social.instagram.handle, href: site.social.instagram.url, Icon: InstagramIcon },
    { key: "tiktok", label: labels.tiktok, detail: site.social.tiktok.handle, href: site.social.tiktok.url, Icon: TikTokIcon },
    { key: "email", label: labels.email, detail: site.email, href: `mailto:${site.email}`, Icon: MailIcon },
  ];
  if (variant === "plain") {
    return (
      <ul className="space-y-2.5">
        {links.map(({ key, label, href, Icon }) => (
          <li key={key}>
            <a
              href={href}
              {...(key !== "email" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              data-track="social_link_click"
              data-track-location={location}
              data-track-network={key}
              className="inline-flex items-center gap-2.5 py-1 hover:text-white transition-colors"
            >
              <Icon className="h-[18px] w-[18px]" />
              {label}
            </a>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="grid gap-3 md:grid-cols-3">
      {links.map(({ key, label, detail, href, Icon }) => (
        <li key={key} className="min-w-0">
          <a
            href={href}
            {...(key !== "email" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            data-track="social_link_click"
            data-track-location={location}
            data-track-network={key}
            className="card flex h-full items-center gap-3.5 px-5 py-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-rose hover:bg-white"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-pink/70 text-plum">
              <Icon className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold">{label}</span>
              <span className="block text-sm text-taupe [overflow-wrap:anywhere]">{detail}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
