const guides = ["browse_click", "instructions_click", "install_click", "install_copied", "start_click"];

// Proposed owner settings. Receiving data is a separate, manual switch in Glimt.
export const profile = {
  site: "nanobazaar",
  origin: "https://nanobazaar.ai",
  project: "nanobazaar/nanobazaar",
  mode: "counts",
  routes: "/,/offers,/how-it-works,/faq,/troubleshooting",
  // Snapshot for optimistic concurrency. Recheck the live profile before cutover.
  revision: 4,
  zone: "Europe/Copenhagen",
  browser: "bannerless",
  enabled: false,
  version: "v3.2026-12-30.1",
  goal: "install_copied",
  campaigns: ["github", "nano_community", "openclaw", "npm", "x"],
  pages: {
    "/": guides,
    "/how-it-works": guides,
    "/faq": guides,
    "/troubleshooting": guides,
    "/offers": ["instructions_click", "json_click", "offer_click", "search_click", "start_click"]
  }
};
