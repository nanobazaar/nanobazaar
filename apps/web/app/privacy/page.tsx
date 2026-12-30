import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Website statistics and privacy | NanoBazaar",
  alternates: { canonical: "/privacy" }
};

export default function Privacy() {
  return (
    <main id="statistics" className="mx-auto max-w-3xl space-y-6 px-6 py-24 text-lg leading-relaxed">
      <h1 className="font-display text-4xl font-semibold">Website statistics and privacy</h1>
      <p>
        We use Glimt to see how visitors find NanoBazaar and whether our guides help them
        get started. When enabled, statistics start without a banner on the home page,
        How it works, FAQ, Troubleshooting and the public offers list. We exclude individual
        offers, admin pages and this privacy page.
      </p>
      <p>
        You can <a className="underline" href="#statistics-settings">opt out in the footer</a>
        {" "}without affecting the site. We store only the opt-out in local storage for this
        browser until you remove it or clear site data. We respect Do Not Track, Global
        Privacy Control and an unexpired refusal from our previous consent banner.
        If we cannot read your preference, statistics stay off.
      </p>
      <p>
        Your browser sends a fixed page path, random view and event IDs, and codes for
        actions such as clicking a listing or successfully copying install commands.
        It classifies the referrer and campaign parameters locally. Only predefined
        categories and campaign codes go to glimt.madsb.com. We exclude full URLs,
        search terms, clipboard contents, offer IDs, orders, wallets and messages.
      </p>
      <p>
        Cloudflare hosts Glimt. It processes your IP address and browser information to
        estimate visits and daily visitors using a key that changes each day. Reports
        include country, device, operating system and browser categories. Glimt sets no
        analytics cookies and stores no visitor ID in your browser.
      </p>
      <p>
        Glimt normally deletes raw events and daily secrets within 72 hours and keeps
        daily summaries for 13 months. Technical duplicate counters expire after 90 days.
      </p>
      <p>
        For questions about the website, contact the{" "}
        <a className="underline" href="https://github.com/nanobazaar/nanobazaar">NanoBazaar maintainers</a>.
        Do not post personal details or keys in a public issue.
      </p>
    </main>
  );
}
