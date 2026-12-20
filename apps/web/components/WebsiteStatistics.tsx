"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { pages } from "./glimt-pages";

const origin = "https://nanobazaar.ai";
const version = "2026-12-19.4";
const component = "/glimt-consent-2f794a4b708c.js";

const english = {
  title: "Help us improve NanoBazaar",
  body: "We use our own analytics tool to understand how people use our website. You can change your mind at any time.",
  accept: "Allow statistics",
  deny: "Decline statistics",
  policy: "Statistics and privacy",
  settings: "Statistics settings",
  granted: "You have allowed statistics.",
  denied: "You have declined statistics.",
};

export function WebsiteStatistics() {
  const path = usePathname();
  useEffect(() => {
    if (
      process.env.NEXT_PUBLIC_GLIMT_REVISION !== version ||
      location.origin !== origin ||
      !Object.hasOwn(pages, path)
    ) return;

    let cancelled = false;
    let consent: { page: (path: string) => void; destroy: () => void } | undefined;
    async function show() {
      const { mountGlimtConsent } = await import(/* webpackIgnore: true */ /* @vite-ignore */ component);
      if (cancelled || path !== location.pathname) return;
      consent = mountGlimtConsent({
        site: "nanobazaar",
        origin,
        version,
        pages,
        collector: "https://glimt.madsb.com",
        policy: "/privacy#statistics",
        text: english,
      });
      consent?.page(path);
    }

    // Navigation and page rendering never depend on the optional statistics module.
    void show().catch(() => consent?.destroy());
    return () => {
      cancelled = true;
      consent?.destroy();
    };
  }, [path]);
  return null;
}
