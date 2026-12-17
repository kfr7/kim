"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** Renders the current year; the server value is used until hydration. */
export function CurrentYear({ initial }: { initial: number }) {
  const year = useSyncExternalStore(noop, () => new Date().getFullYear(), () => initial);
  return <>{year}</>;
}
