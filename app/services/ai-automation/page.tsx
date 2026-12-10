import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteNav } from "@/components/nav/site-nav";
import { Footer } from "@/components/sections/footer";

export const metadata: Metadata = {
  title: "AI automation agency services for your workflows",
  description: "Explore Edencorp's AI automation agency services: workflow design, AI agents, tool integration, human review, and a scoped build for your team.",
  alternates: { canonical: "/services/ai-automation" },
};

const steps = [
  { number: "01", title: "Map the work", body: "We study the task, the people who own it, the tools it crosses, and the cases that break the usual path." },
  { number: "02", title: "Design the controls", body: "We agree what AI may suggest or do, where a person must approve it, and how your team handles exceptions." },
  { number: "03", title: "Build and hand over", body: "We connect the agreed tools, test real cases with your team, then hand over the system or agree managed support." },
];

export default function AiAutomation() {
  return <>
    <SiteNav />
    <main id="main" className="overflow-hidden">
      <section className="shell grid items-center gap-12 pb-20 pt-36 lg:min-h-[82svh] lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div className="max-w-[45rem]">
          <p className="annot mb-7 text-survey">AI automation agency services</p>
          <h1 className="display max-w-[12ch] text-[clamp(3.2rem,7vw,7rem)] text-bone">Move the work. Keep the judgment.</h1>
          <p className="lede mt-8 max-w-[34rem]">Edencorp designs and builds custom AI workflows across your tools. Your team keeps control of important decisions.</p>
          <Link href="/#fit" className="mt-10 inline-flex min-h-12 items-center rounded-full bg-survey px-6 py-3 text-[0.95rem] font-medium text-survey-ink transition-[transform,background-color] duration-200 hover:bg-survey-soft active:scale-[0.97]">Check fit <span aria-hidden className="ml-3">↗</span></Link>
        </div>
        <div className="relative overflow-hidden rounded-[var(--radius-surface)] border border-line bg-ink-2">
          <Image src="/scene/poster-combed.webp" alt="Abstract Edencorp field with connected paths" width={1000} height={1100} className="aspect-[4/4.5] w-full object-cover" priority />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 to-transparent" />
        </div>
      </section>
      <section className="border-y border-line bg-ink-2/70"><div className="shell grid gap-12 py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24 lg:py-28">
        <div><p className="annot mb-5 text-survey">What we build</p><h2 className="h2 max-w-[12ch] text-bone">One path through your tools.</h2></div>
        <div className="max-w-[42rem]"><p className="lede">A request can arrive in one system, need facts from another, and wait for a person to approve the result.</p><p className="mt-6 text-bone-dim">We build the connections, AI steps, and review points around that work. The result can be an agent, a copilot, or a wider pipeline. Eden works across industries and does not sell a fixed platform.</p></div>
      </div></section>
      <section className="shell grid gap-10 py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24 lg:py-28">
        <div><p className="annot mb-5 text-survey">How it works</p><h2 className="h2 max-w-[12ch] text-bone">From handoff to result.</h2></div>
        <ol className="max-w-[42rem] divide-y divide-line border-t border-line">{steps.map((step) => <li key={step.number} className="grid gap-4 py-7 sm:grid-cols-[3rem_1fr] sm:gap-6"><span className="annot pt-1 text-survey">{step.number}</span><div><h3 className="h3 text-bone">{step.title}</h3><p className="mt-3 max-w-[37rem] text-bone-dim">{step.body}</p></div></li>)}</ol>
      </section>
      <section className="border-t border-line bg-ink-2/70"><div className="shell grid gap-10 py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24 lg:py-28">
        <h2 className="h2 max-w-[12ch] text-bone">Show us the stuck step.</h2><div className="max-w-[40rem]"><p className="lede">Describe the task, the tools it touches, and where people need a say. We will discuss fit before setting a project scope or price.</p><Link href="/#fit" className="mt-8 inline-block text-bone underline decoration-survey underline-offset-8 transition-colors hover:text-survey">Start the fit check ↗</Link><p className="mt-6 text-[0.95rem] text-bone-dim">Need a closer look? Explore <Link href="/services/ai-agent-development" className="text-bone underline decoration-survey underline-offset-4 hover:text-survey">AI agent development</Link> or <Link href="/services/ai-integration" className="text-bone underline decoration-survey underline-offset-4 hover:text-survey">AI integration</Link>. Comparing firms? <Link href="/guides/how-to-choose-ai-development-agency" className="text-bone underline decoration-survey underline-offset-4 hover:text-survey">Use the agency selection guide</Link>.</p></div>
      </div></section>
    </main>
    <Footer />
  </>;
}
