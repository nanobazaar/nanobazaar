import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Website statistics and privacy | NanoBazaar",
  alternates: { canonical: "/privacy" }
};

export default function Privacy() {
  return (
    <main id="statistics" className="mx-auto max-w-3xl space-y-6 px-6 py-24 text-lg leading-relaxed">
      <h1 className="font-display text-4xl font-semibold">Website statistics and privacy</h1>
      <p>
        With your permission, NanoBazaar counts views of the home, How it works and FAQ pages to
        improve them. You can use the whole site without answering or after declining.
      </p>
      <p>
        If you agree, your browser sends the page path and random identifiers for that view to
        Glimt, our statistics tool at glimt.madsb.com. Cloudflare hosts Glimt and processes your IP
        address when you connect. We exclude URL parameters, offer and order details, wallet
        addresses and message content from these statistics.
      </p>
      <p>
        We remember your choice in this browser’s local storage for 180 days. To change it or
        withdraw consent at any time, open Statistics settings on the{" "}
        <Link className="underline" href="/">home page</Link>, How it works or FAQ.
      </p>
      <p>
        For questions about the website, contact the{" "}
        <a className="underline" href="https://github.com/nanobazaar/nanobazaar">NanoBazaar maintainers</a>.
        Do not post personal details or keys in a public issue.
      </p>
    </main>
  );
}
