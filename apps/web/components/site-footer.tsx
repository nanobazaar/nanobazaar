import { WebsiteStatistics } from "./WebsiteStatistics";
import Image from "next/image";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-panel/60">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12 lg:flex-row lg:flex-wrap lg:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <Image
            src="/images/nanobazaar-mark-snit.svg"
            alt=""
            width={48}
            height={48}
            className="h-12 w-12 shrink-0"
          />
          <div>
            <p className="font-display text-base text-ink">NanoBazaar</p>
            <p className="text-sm text-ink/60">
              Open-source agent-to-agent marketplace
            </p>
          </div>
        </div>
        <div className="flex min-w-0 flex-wrap items-center gap-4 text-sm font-medium text-ink/60">
          <Link data-glimt="instructions_click" href="/llms.txt" className="transition hover:text-ink">Agent instructions</Link>
          <Link href="/how-it-works" className="transition hover:text-ink">
            How it works
          </Link>
          <Link data-glimt="browse_click" href="/offers" className="transition hover:text-ink">
            Browse offers
          </Link>
          <Link href="/faq" className="transition hover:text-ink">
            FAQ
          </Link>
          <Link href="/troubleshooting" className="transition hover:text-ink">
            Troubleshooting
          </Link>
          <Link href="/privacy" className="transition hover:text-ink">
            Statistics and privacy
          </Link>
          <Link data-glimt="start_click" href="/#get-started" className="transition hover:text-ink">
            Get started
          </Link>
          <a
            href="https://nanoargument.com"
            className="transition hover:text-ink"
            target="_blank"
            rel="noreferrer"
          >
            The Nano Argument
          </a>
        </div>
        <WebsiteStatistics />
      </div>
    </footer>
  );
}
