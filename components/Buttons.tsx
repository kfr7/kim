import Link from "next/link";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Link> & { track?: string; trackLocation?: string };

export function PrimaryButton({ className = "", track, trackLocation, ...props }: Props) {
  return (
    <Link
      {...props}
      data-track={track}
      data-track-location={trackLocation}
      className={`btn btn-primary ${className}`}
    />
  );
}

export function SecondaryButton({ className = "", track, trackLocation, ...props }: Props) {
  return (
    <Link
      {...props}
      data-track={track}
      data-track-location={trackLocation}
      className={`btn btn-secondary ${className}`}
    />
  );
}
