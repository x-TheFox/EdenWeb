import Link from "next/link";
import { Wordmark } from "@/components/brand/mark";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-ink">
      <div className="shell flex flex-col gap-10 py-14 md:flex-row md:items-end md:justify-between">
        <div>
          <Wordmark className="text-[1.3rem] text-bone" />
          <p className="mt-4 max-w-[22rem] text-[0.95rem] text-bone-dim">Bespoke AI and software engineering.</p>
        </div>
        <div className="flex flex-col gap-3 text-[0.95rem] md:items-end">
          <div className="flex flex-col gap-1 md:items-end">
            <a href={`mailto:${site.email}`} className="text-bone transition-colors hover:text-survey">
              {site.email}
            </a>
            <a href={`mailto:${site.supportEmail}`} className="text-bone-dim transition-colors hover:text-survey">
              {site.supportEmail}
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-moss">
            <Link href="/about" className="transition-colors hover:text-bone">About</Link>
            <Link href="/privacy" className="transition-colors hover:text-bone">Privacy</Link>
            <span>&copy; {new Date().getFullYear()} Edencorp</span>
            <a href="https://tin.computer" className="inline-flex items-center gap-1 transition-colors hover:text-bone"><svg aria-hidden="true" viewBox="0 0 32 32" className="size-[0.8em]"><rect width="32" height="32" fill="#66DC9D" /></svg>Growth by Tin</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
