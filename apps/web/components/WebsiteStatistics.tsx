"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { mountGlimt, Status } from "@/lib/glimt-7dcbf281eb4a";
import { profile } from "./glimt-pages";

const messages = {
  on: "Website statistics are on.",
  off: "You’ve opted out of website statistics in this browser.",
  blocked: "Your browser privacy signal or earlier choice blocks statistics.",
  storage: "Statistics are off. We can’t read or save your preference in this browser.",
  unavailable: "Website statistics are unavailable."
};

type Client = ReturnType<typeof mountGlimt>;

// Bind asynchronous clipboard success to the view that initiated the copy.
let currentView: { client: Client } | undefined;

export function beginInstallCopy() {
  const view = currentView;
  if (!view || view.client.status() !== "on") return;
  return () => {
    if (view === currentView) view.client.track("install_copied");
  };
}

export function WebsiteStatistics() {
  const path = usePathname();
  const client = useRef<Client | null>(null);
  const initialPath = useRef(path);
  const [status, setStatus] = useState<Status | "unavailable" | null>(null);
  const measured = Object.hasOwn(profile.pages, path);
  const settings = path === "/privacy";

  useEffect(() => () => client.current?.destroy(), []);

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_GLIMT_REVISION !== profile.version ||
        location.origin !== profile.origin || (!measured && !settings)) return;

    let cancelled = false;
    async function load() {
      const { mountGlimt } = await import("@/lib/glimt-7dcbf281eb4a");
      if (cancelled || path !== location.pathname) return;
      if (!client.current) {
        const { site, origin, version, pages, campaigns } = profile;
        client.current = mountGlimt({
          site, origin, version, pages, campaigns,
          collector: "https://glimt.madsb.com",
          onChange(state) {
            if (state !== "on") currentView = undefined;
            else if (client.current) currentView = { client: client.current };
            setStatus(state);
          }
        });
        // A first visit to an excluded route must not supply a later landing source.
        if (initialPath.current !== path) client.current.leave();
      }
      if (measured) {
        client.current.page(path);
        currentView = { client: client.current };
      }
      setStatus(client.current.status());
    }
    void load().catch(() => {
      if (!cancelled) setStatus("unavailable");
    });
    return () => {
      cancelled = true;
      currentView = undefined;
      client.current?.leave();
    };
  }, [path, measured, settings]);

  if (!measured && !settings) return null;
  if (!status) return settings ? <p id="statistics-settings">Website statistics are inactive.</p> : null;
  return (
    <div id="statistics-settings" className="flex flex-wrap items-center gap-2 text-sm text-ink/80">
      <span role="status">{messages[status]}</span>
      {(status === "on" || status === "off") && (
        <button type="button" className="underline underline-offset-4 hover:text-ink"
          onClick={() => client.current?.setOptOut(status === "on")}>
          {status === "on" ? "Opt out of statistics" : "Turn statistics back on"}
        </button>
      )}
    </div>
  );
}
