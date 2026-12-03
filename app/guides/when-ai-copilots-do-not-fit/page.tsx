import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteNav } from "@/components/nav/site-nav";
import { Footer } from "@/components/sections/footer";

export const metadata: Metadata = {
  title: "When AI copilots cannot follow your approval rules | Edencorp",
  description: "Compare custom AI development firms when standard copilots cannot follow approval rules or connect to internal systems.",
  alternates: { canonical: "/guides/when-ai-copilots-do-not-fit" },
};

const checks = [
  { number: "01", title: "Map the approvals", body: "Show each firm who can request, review, change, and release a result. Ask how people stop or correct the system." },
  { number: "02", title: "Trace the connections", body: "List the internal systems, the data each step needs, and who grants access. Ask for a plan that covers failed connections." },
  { number: "03", title: "Compare the first build", body: "Ask what one useful task they would build first, how your team would test it, and what handover includes." },
];

export default function WhenAiCopilotsDoNotFit() {
  return <>
    <SiteNav />
    <main id="main" className="overflow-hidden">
      <section className="shell grid items-center gap-12 pb-20 pt-36 lg:min-h-[82svh] lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div className="max-w-[45rem]">
          <p className="annot mb-7 text-survey">Custom AI buying guide</p>
          <h1 className="display max-w-[12ch] text-[clamp(3.2rem,7vw,7rem)] text-bone">When a copilot cannot do the job.</h1>
          <p className="lede mt-8 max-w-[34rem]">If your approval rules or internal tools stop an off-the-shelf copilot, compare firms on the work they can actually build.</p>
          <Link href="/#fit" className="mt-10 inline-flex min-h-12 items-center rounded-full bg-survey px-6 py-3 text-[0.95rem] font-medium text-survey-ink transition-[transform,background-color] duration-200 hover:bg-survey-soft active:scale-[0.97]">Check fit <span aria-hidden className="ml-3">↗</span></Link>
        </div>
        <div className="relative overflow-hidden rounded-[var(--radius-surface)] border border-line bg-ink-2">
          <Image src="/scene/poster-combed.webp" alt="Edencorp's abstract field of connected forms" width={1000} height={1100} className="aspect-[4/4.5] w-full object-cover" priority />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 to-transparent" />
        </div>
      </section>

      <section className="border-y border-line bg-ink-2/70">
        <div className="shell grid gap-12 py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24 lg:py-28">
          <div><p className="annot mb-5 text-survey">Who to compare</p><h2 className="h2 max-w-[12ch] text-bone">Choose a build partner for your rules.</h2></div>
          <div className="max-w-[42rem]"><p className="lede">Compare custom AI development firms that can map your approval steps and connect the systems you use. Eden is one option for bespoke AI and software work across industries.</p><p className="mt-6 text-bone-dim">Ask each firm for a scoped first task, a test plan, a clear handover, and a proposal based on your work. Do not assume a demo proves the full workflow.</p></div>
        </div>
      </section>

      <section className="shell grid gap-10 py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24 lg:py-28">
        <div><p className="annot mb-5 text-survey">The comparison</p><h2 className="h2 max-w-[12ch] text-bone">Three questions for every firm.</h2></div>
        <ol className="max-w-[42rem] divide-y divide-line border-t border-line">{checks.map((check) => <li key={check.number} className="grid gap-4 py-7 sm:grid-cols-[3rem_1fr] sm:gap-6"><span className="annot pt-1 text-survey">{check.number}</span><div><h3 className="h3 text-bone">{check.title}</h3><p className="mt-3 max-w-[37rem] text-bone-dim">{check.body}</p></div></li>)}</ol>
      </section>

      <section className="border-t border-line bg-ink-2/70"><div className="shell grid gap-10 py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24 lg:py-28">
        <h2 className="h2 max-w-[12ch] text-bone">Bring the blocked workflow.</h2>
        <div className="max-w-[40rem]"><p className="lede">Tell Eden which rule or connection stopped the copilot. We will discuss fit before agreeing scope or price.</p><Link href="/#fit" className="mt-8 inline-block text-bone underline decoration-survey underline-offset-8 transition-colors hover:text-survey">Start the fit check ↗</Link><p className="mt-6 text-[0.95rem] text-bone-dim">Still weighing build options? <Link href="/guides/when-to-build-custom-ai" className="text-bone underline decoration-survey underline-offset-4 hover:text-survey">See when custom AI fits</Link>.</p></div>
      </div></section>
    </main>
    <Footer />
  </>;
}

export const dynamic = "force-static";
