"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const paths = ["/", "/offers", "/how-it-works", "/faq", "/troubleshooting"];

export function Glimt() {
  const pathname = usePathname();

  useEffect(() => {
    if (location.origin !== "https://nanobazaar.ai" || !paths.includes(pathname)) return;
    if (document.getElementById("nanobazaar-glimt")) return;

    const script = document.createElement("script");
    script.id = "nanobazaar-glimt";
    script.src = "https://glimt.madsb.com/g.js";
    script.crossOrigin = "anonymous";
    script.referrerPolicy = "no-referrer";
    script.dataset.host = "nanobazaar.ai";
    script.dataset.site = "nanobazaar";
    script.dataset.routes = paths.join(",");
    document.head.appendChild(script);
  }, [pathname]);

  return null;
}
