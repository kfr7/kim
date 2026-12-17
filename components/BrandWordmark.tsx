import Link from "next/link";

export function BrandWordmark({ href, className = "" }: { href: string; className?: string }) {
  return (
    <Link
      href={href}
      className={`font-serif text-[1.05rem] font-semibold tracking-[0.22em] text-espresso whitespace-nowrap ${className}`}
      aria-label="Soy Kimi Fit"
    >
      SOY KIMI FIT
    </Link>
  );
}
