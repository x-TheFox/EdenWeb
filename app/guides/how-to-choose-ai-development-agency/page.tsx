import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteNav } from "@/components/nav/site-nav";
import { Footer } from "@/components/sections/footer";

export const metadata: Metadata = {
  title: "How to choose an AI development agency",
  description: "Compare AI development agencies by asking for a clear scope, integration plan, human review steps, handover terms, and evidence behind their claims.",
  alternates: { canonical: "/guides/how-to-choose-ai-development-agency" },
};

const checks = [
  { number: "01", title: "Ask for a scoped first build", body: "Give each firm the same real task. Ask what it would build first, what it would leave out, and how it would test success." },
  { number: "02", title: "Trace the work into your tools", body: "Ask which systems the build must read or change. Request an integration plan with access limits, failure handling, and a person responsible for each approval." },
  { number: "03", title: "See how people stay in control", body: "Ask to see review steps for wrong answers and risky actions. A demo should show what happens when the system is uncertain, not only when it works." },
  { number: "04", title: "Agree the handover", body: "Request the source-code, documentation, support, and model-usage terms in writing. Ask who can operate the system if the agency leaves." },
];

export default function AgencySelectionGuide() {
  return <>
    <SiteNav />
    <main id="main" className="overflow-hidden">
      <section className="shell grid items-center gap-12 pb-20 pt-36 lg:min-h-[82svh] lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div className="max-w-[45rem]">
          <p className="annot mb-7 text-survey">AI agency selection</p>
          <h1 className="display max-w-[13ch] text-[clamp(3.2rem,7vw,7rem)] text-bone">Choose the team behind the build.</h1>
          <p className="lede mt-8 max-w-[34rem]">The best pitch is a plan you can question. Use these checks to compare firms on the work that matters to you.</p>
          <Link href="/#fit" className="mt-10 inline-flex min-h-12 items-center rounded-full bg-survey px-6 py-3 text-[0.95rem] font-medium text-survey-ink transition-[transform,background-color] duration-200 hover:bg-survey-soft active:scale-[0.97]">Check fit <span aria-hidden className="ml-3">↗</span></Link>
        </div>
        <div className="relative overflow-hidden rounded-[var(--radius-surface)] border border-line bg-ink-2">
          <Image src="/scene/poster-split.webp" alt="Edencorp's abstract field of diverging forms" width={1000} height={1100} className="aspect-[4/4.5] w-full object-cover" priority />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 to-transparent" />
        </div>
      </section>

      <section className="border-y border-line bg-ink-2/70">
        <div className="shell grid gap-12 py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24 lg:py-28">
          <div><p className="annot mb-5 text-survey">Compare the proposals</p><h2 className="h2 max-w-[12ch] text-bone">Four checks before you sign.</h2></div>
          <ol className="max-w-[42rem] divide-y divide-line border-t border-line">
            {checks.map((check) => <li key={check.number} className="grid gap-4 py-7 sm:grid-cols-[3rem_1fr] sm:gap-6"><span className="annot pt-1 text-survey">{check.number}</span><div><h3 className="h3 text-bone">{check.title}</h3><p className="mt-3 max-w-[37rem] text-bone-dim">{check.body}</p></div></li>)}
          </ol>
        </div>
      </section>

      <section className="shell grid gap-10 py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24 lg:py-28">
        <div><p className="annot mb-5 text-survey">A fair comparison</p><h2 className="h2 max-w-[12ch] text-bone">Ask for evidence, not certainty.</h2></div>
        <div className="max-w-[40rem]">
          <p className="lede">Request a relevant example, a test plan, and the names of the people who will do the work. Check which claims they can show today.</p>
          <p className="mt-6 text-bone-dim">Compare proposals against the same task and the same limits. Eden starts with a fit check, then studies the work before proposing scope and price.</p>
          <p className="mt-6 text-[0.95rem] text-bone-dim">Still deciding what to build? <Link href="/guides/when-to-build-custom-ai" className="text-bone underline decoration-survey underline-offset-4 hover:text-survey">Choose the right path</Link>. If a standard copilot cannot follow your rules, <Link href="/guides/when-ai-copilots-do-not-fit" className="text-bone underline decoration-survey underline-offset-4 hover:text-survey">compare that case</Link>. Compare an <Link href="/guides/ai-agency-vs-in-house" className="text-bone underline decoration-survey underline-offset-4 hover:text-survey">agency with an in-house team</Link> or an <Link href="/guides/ai-agency-vs-freelancer" className="text-bone underline decoration-survey underline-offset-4 hover:text-survey">agency with a freelancer</Link>.</p>
        </div>
      </section>
    </main>
    <Footer />
  </>;
}
