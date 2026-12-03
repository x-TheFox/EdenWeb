import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteNav } from "@/components/nav/site-nav";
import { Footer } from "@/components/sections/footer";

export const metadata: Metadata = {
  title: "How to build an AI assistant with human review",
  description: "Plan a custom AI assistant with clear review steps, safe software connections, and a handoff your team can operate.",
  alternates: { canonical: "/guides/build-ai-assistant-with-human-review" },
};

const steps = [
  { number: "01", title: "Choose one task", body: "Bring real examples, the result you need, and cases an assistant must refuse or send to a person. Start with one useful workflow." },
  { number: "02", title: "Design the review point", body: "Name who checks each draft, what they can change, and who approves release. Record rejected results so the next version can be tested." },
  { number: "03", title: "Plan the software handoff", body: "Map where data enters and where approved results go. Agree access, failure handling, tests, documentation, and who runs the system after launch." },
];

export default function BuildAiAssistantWithHumanReview() {
  return <>
    <SiteNav />
    <main id="main" className="overflow-hidden">
      <section className="shell grid items-center gap-12 pb-20 pt-36 lg:min-h-[82svh] lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div className="max-w-[45rem]">
          <p className="annot mb-7 text-survey">Custom AI build guide</p>
          <h1 className="display max-w-[13ch] text-[clamp(3.2rem,7vw,7rem)] text-bone">Build an AI assistant your team can review.</h1>
          <p className="lede mt-8 max-w-[34rem]">You do not need in-house AI engineers to start. Define the job, the human decision, and the software handoff first.</p>
          <Link href="/#fit" className="mt-10 inline-flex min-h-12 items-center rounded-full bg-survey px-6 py-3 text-[0.95rem] font-medium text-survey-ink transition-[transform,background-color] duration-200 hover:bg-survey-soft active:scale-[0.97]">Check fit <span aria-hidden className="ml-3">↗</span></Link>
        </div>
        <div className="relative overflow-hidden rounded-[var(--radius-surface)] border border-line bg-ink-2">
          <Image src="/scene/poster-survey.webp" alt="Edencorp's abstract field of connected forms" width={1000} height={1100} className="aspect-[4/4.5] w-full object-cover" priority />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 to-transparent" />
        </div>
      </section>

      <section className="border-y border-line bg-ink-2/70">
        <div className="shell grid gap-12 py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24 lg:py-28">
          <div><p className="annot mb-5 text-survey">The build brief</p><h2 className="h2 max-w-[12ch] text-bone">Set the boundaries before the tools.</h2></div>
          <div className="max-w-[42rem]"><p className="lede">A custom assistant needs more than a prompt. Ask a build partner to show the full path from input to reviewed result.</p><p className="mt-6 text-bone-dim">Keep a person in charge of decisions that carry risk. Test the handoff with examples from your own work before making it routine.</p></div>
        </div>
      </section>

      <section className="shell grid gap-10 py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24 lg:py-28">
        <div><p className="annot mb-5 text-survey">Three build decisions</p><h2 className="h2 max-w-[12ch] text-bone">Make review part of the workflow.</h2></div>
        <ol className="max-w-[42rem] divide-y divide-line border-t border-line">{steps.map((step) => <li key={step.number} className="grid gap-4 py-7 sm:grid-cols-[3rem_1fr] sm:gap-6"><span className="annot pt-1 text-survey">{step.number}</span><div><h3 className="h3 text-bone">{step.title}</h3><p className="mt-3 max-w-[37rem] text-bone-dim">{step.body}</p></div></li>)}</ol>
      </section>

      <section className="border-t border-line bg-ink-2/70"><div className="shell grid gap-10 py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24 lg:py-28">
        <h2 className="h2 max-w-[12ch] text-bone">Bring us the first task.</h2>
        <div className="max-w-[40rem]"><p className="lede">Eden builds bespoke AI and software across industries. Tell us what needs review and where the approved result should go. We will discuss fit, then scope the work.</p><Link href="/#fit" className="mt-8 inline-block text-bone underline decoration-survey underline-offset-8 transition-colors hover:text-survey">Start the fit check ↗</Link><p className="mt-6 text-[0.95rem] text-bone-dim">Still choosing the right approach? <Link href="/guides/when-to-build-custom-ai" className="text-bone underline decoration-survey underline-offset-4 hover:text-survey">See when custom AI fits</Link>.</p></div>
      </div></section>
    </main>
    <Footer />
  </>;
}

export const dynamic = "force-static";
