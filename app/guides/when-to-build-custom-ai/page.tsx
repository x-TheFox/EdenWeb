import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteNav } from "@/components/nav/site-nav";
import { Footer } from "@/components/sections/footer";

export const metadata: Metadata = {
  title: "When to build custom AI for your business",
  description: "Decide when custom AI fits your work, when an existing tool is enough, and what to prepare before commissioning a build.",
  alternates: { canonical: "/guides/when-to-build-custom-ai" },
};

const choices = [
  { number: "01", title: "Use an existing tool", body: "Choose this when the task is common, your team can use the tool as sold, and its data and review controls meet your needs." },
  { number: "02", title: "Build ordinary software", body: "Choose this when the rules are clear and repeatable. A form, integration, or dashboard may solve the problem without AI." },
  { number: "03", title: "Build custom AI", body: "Consider this when the work needs judgment across varied inputs, must fit your tools, and needs checks your team can control." },
];

export default function WhenToBuildCustomAi() {
  return <>
    <SiteNav />
    <main id="main" className="overflow-hidden">
      <section className="shell grid items-center gap-12 pb-20 pt-36 lg:min-h-[82svh] lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div className="max-w-[45rem]">
          <p className="annot mb-7 text-survey">Custom AI buying guide</p>
          <h1 className="display max-w-[12ch] text-[clamp(3.2rem,7vw,7rem)] text-bone">Does this work need custom AI?</h1>
          <p className="lede mt-8 max-w-[34rem]">Start with the job. The right answer may be an existing tool, ordinary software, or a system built for you.</p>
          <Link href="/#fit" className="mt-10 inline-flex min-h-12 items-center rounded-full bg-survey px-6 py-3 text-[0.95rem] font-medium text-survey-ink transition-[transform,background-color] duration-200 hover:bg-survey-soft active:scale-[0.97]">Check fit <span aria-hidden className="ml-3">↗</span></Link>
        </div>
        <div className="relative overflow-hidden rounded-[var(--radius-surface)] border border-line bg-ink-2">
          <Image src="/scene/poster-split.webp" alt="Edencorp's abstract field of diverging forms" width={1000} height={1100} className="aspect-[4/4.5] w-full object-cover" priority />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 to-transparent" />
        </div>
      </section>

      <section className="border-y border-line bg-ink-2/70">
        <div className="shell grid gap-12 py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24 lg:py-28">
          <div><p className="annot mb-5 text-survey">Choose the smallest useful path</p><h2 className="h2 max-w-[12ch] text-bone">Three ways to solve the job.</h2></div>
          <ol className="max-w-[42rem] divide-y divide-line border-t border-line">
            {choices.map((choice) => <li key={choice.number} className="grid gap-4 py-7 sm:grid-cols-[3rem_1fr] sm:gap-6"><span className="annot pt-1 text-survey">{choice.number}</span><div><h3 className="h3 text-bone">{choice.title}</h3><p className="mt-3 max-w-[37rem] text-bone-dim">{choice.body}</p></div></li>)}
          </ol>
        </div>
      </section>

      <section className="shell grid gap-10 py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24 lg:py-28">
        <div><p className="annot mb-5 text-survey">Before you commission</p><h2 className="h2 max-w-[12ch] text-bone">Bring the work, not a feature list.</h2></div>
        <div className="max-w-[40rem]">
          <p className="lede">Name the task, who owns it, and what a good result looks like. Show the inputs, tools, and cases that need a person to decide.</p>
          <p className="mt-6 text-bone-dim">Ask a build partner how the first version will be tested, where people keep control, and what it costs to run. If a simpler tool covers the job, use it.</p>
          <p className="mt-6 text-bone-dim">Eden studies the work before proposing scope and price. The fit check starts that discussion; it does not commit you to a build.</p>
          <Link href="/#fit" className="mt-8 inline-block text-bone underline decoration-survey underline-offset-8 transition-colors hover:text-survey">Tell us what you need ↗</Link>
          <p className="mt-6 text-[0.95rem] text-bone-dim">Need a plan? <Link href="/guides/ai-project-planning" className="text-bone underline decoration-survey underline-offset-4 hover:text-survey">Start with the work</Link>. Comparing proposals? <Link href="/guides/custom-ai-project-cost" className="text-bone underline decoration-survey underline-offset-4 hover:text-survey">See what shapes the cost</Link>.</p>
        </div>
      </section>
    </main>
    <Footer />
  </>;
}
