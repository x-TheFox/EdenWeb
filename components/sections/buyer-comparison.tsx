import Image from "next/image";
import Link from "next/link";
import { SiteNav } from "@/components/nav/site-nav";
import { Footer } from "@/components/sections/footer";

type Point = { number: string; title: string; body: string };

export function BuyerComparison({ eyebrow, title, intro, points, conclusion, image }: { eyebrow: string; title: string; intro: string; points: Point[]; conclusion: string; image: string }) {
  return <>
    <SiteNav />
    <main id="main" className="overflow-hidden">
      <section className="shell grid items-center gap-12 pb-20 pt-36 lg:min-h-[82svh] lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div className="max-w-[45rem]">
          <p className="annot mb-7 text-survey">{eyebrow}</p>
          <h1 className="display max-w-[13ch] text-[clamp(3.2rem,7vw,7rem)] text-bone">{title}</h1>
          <p className="lede mt-8 max-w-[34rem]">{intro}</p>
          <Link href="/#fit" className="mt-10 inline-flex min-h-12 items-center rounded-full bg-survey px-6 py-3 text-[0.95rem] font-medium text-survey-ink transition-[transform,background-color] duration-200 hover:bg-survey-soft active:scale-[0.97]">Check fit <span aria-hidden className="ml-3">↗</span></Link>
        </div>
        <div className="relative overflow-hidden rounded-[var(--radius-surface)] border border-line bg-ink-2">
          <Image src={image} alt="Edencorp's abstract field of connected forms" width={1000} height={1100} className="aspect-[4/4.5] w-full object-cover" priority />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 to-transparent" />
        </div>
      </section>
      <section className="border-y border-line bg-ink-2/70">
        <div className="shell grid gap-12 py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24 lg:py-28">
          <div><p className="annot mb-5 text-survey">Compare the options</p><h2 className="h2 max-w-[12ch] text-bone">Choose by the work.</h2></div>
          <ol className="max-w-[42rem] divide-y divide-line border-t border-line">
            {points.map((point) => <li key={point.number} className="grid gap-4 py-7 sm:grid-cols-[3rem_1fr] sm:gap-6"><span className="annot pt-1 text-survey">{point.number}</span><div><h3 className="h3 text-bone">{point.title}</h3><p className="mt-3 max-w-[37rem] text-bone-dim">{point.body}</p></div></li>)}
          </ol>
        </div>
      </section>
      <section className="shell grid gap-10 py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24 lg:py-28">
        <div><p className="annot mb-5 text-survey">Make the call</p><h2 className="h2 max-w-[12ch] text-bone">Compare a real task.</h2></div>
        <div className="max-w-[40rem]">
          <p className="lede">{conclusion}</p>
          <p className="mt-6 text-bone-dim">Eden studies your work before proposing scope and price. A <Link href="/guides/how-to-choose-ai-development-agency" className="text-bone underline decoration-survey underline-offset-4 hover:text-survey">buyer checklist</Link> can help you compare proposals.</p>
        </div>
      </section>
    </main>
    <Footer />
  </>;
}
