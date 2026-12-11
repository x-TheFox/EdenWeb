import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteNav } from "@/components/nav/site-nav";
import { Footer } from "@/components/sections/footer";

export const metadata: Metadata = {
  title: "Need custom AI or software built?",
  description: "Need an AI system, agent, or custom software? Edencorp studies your work and builds across industries. See the services and check project fit.",
  alternates: { canonical: "/services" },
};

const services = [
  {
    number: "01",
    title: "AI systems",
    body: "Copilots, decision support, AI workforces, and agents built around your team and tools.",
    href: "/services/ai-development",
    label: "Explore AI development",
  },
  {
    number: "02",
    title: "Software engineering",
    body: "New products, internal tools, and connected systems built for the work you need done.",
    href: "/services/custom-software-development",
    label: "Explore custom software",
  },
];

export default function Services() {
  return (
    <>
      <SiteNav />
      <main id="main" className="overflow-hidden">
        <section className="shell grid items-center gap-12 pb-20 pt-36 lg:min-h-[82svh] lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div className="max-w-[45rem]">
            <p className="annot mb-7 text-survey">What Edencorp does</p>
            <h1 className="display max-w-[13ch] text-[clamp(3.2rem,7vw,7rem)] text-bone">Custom AI and software. Built for your work.</h1>
            <p className="lede mt-8 max-w-[34rem]">Edencorp studies your business, then designs and builds the AI or software it needs. We work across industries.</p>
            <Link href="/#fit" className="mt-10 inline-flex min-h-12 items-center rounded-full bg-survey px-6 py-3 text-[0.95rem] font-medium text-survey-ink transition-[transform,background-color] duration-200 hover:bg-survey-soft active:scale-[0.97]">Check fit <span aria-hidden className="ml-3">↗</span></Link>
          </div>
          <div className="relative overflow-hidden rounded-[var(--radius-surface)] border border-line bg-ink-2">
            <Image src="/scene/poster-own.webp" alt="Abstract Edencorp field with distinct forms" width={1000} height={1100} className="aspect-[4/4.5] w-full object-cover" priority />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 to-transparent" />
          </div>
        </section>

        <section className="border-y border-line bg-ink-2/70">
          <div className="shell grid gap-10 py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24 lg:py-28">
            <div>
              <p className="annot mb-5 text-survey">The offer</p>
              <h2 className="h2 max-w-[12ch] text-bone">The build follows the need.</h2>
            </div>
            <div className="max-w-[42rem]">
              <p className="lede">Bring us an AI task, a software idea, or a process that needs a new system. If you are shaping the brief, read our <Link href="/guides/ai-project-planning" className="underline decoration-survey underline-offset-4 hover:text-survey">AI project planning guide</Link>. For a build with review steps and a software handoff, <Link href="/guides/build-ai-assistant-with-human-review" className="underline decoration-survey underline-offset-4 hover:text-survey">plan the assistant</Link>. When you compare firms, <Link href="/guides/how-to-choose-ai-development-agency" className="underline decoration-survey underline-offset-4 hover:text-survey">use these agency checks</Link>. Compare an <Link href="/guides/ai-agency-vs-in-house" className="underline decoration-survey underline-offset-4 hover:text-survey">agency with an in-house team</Link> or an <Link href="/guides/ai-agency-vs-freelancer" className="underline decoration-survey underline-offset-4 hover:text-survey">agency with a freelancer</Link>.</p>
              <p className="mt-6 text-bone-dim">We learn the work and agree the scope before choosing the build. Eden does not sell a fixed platform or standard package. See what shapes <Link href="/guides/custom-ai-project-cost" className="underline decoration-survey underline-offset-4 hover:text-survey">custom AI project costs</Link>.</p>
            </div>
          </div>
        </section>

        <section className="shell grid gap-10 py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24 lg:py-28">
          <div>
            <p className="annot mb-5 text-survey">Where we can help</p>
            <h2 className="h2 max-w-[12ch] text-bone">Two broad ways to build.</h2>
          </div>
          <div className="max-w-[42rem] divide-y divide-line border-t border-line">
            {services.map((service) => (
              <div key={service.number} className="grid gap-4 py-8 sm:grid-cols-[3rem_1fr] sm:gap-6">
                <span className="annot pt-1 text-survey">{service.number}</span>
                <div>
                  <h3 className="h3 text-bone">{service.title}</h3>
                  <p className="mt-3 text-bone-dim">{service.body}</p>
                  <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
                    <Link href={service.href} className="text-bone underline decoration-survey underline-offset-4 transition-colors hover:text-survey">{service.label} ↗</Link>
                    {service.number === "01" && <Link href="/services/ai-agent-development" className="text-bone underline decoration-survey underline-offset-4 transition-colors hover:text-survey">Explore AI agent development ↗</Link>}
                    {service.number === "01" && <Link href="/services/ai-integration" className="text-bone underline decoration-survey underline-offset-4 transition-colors hover:text-survey">Explore AI integration ↗</Link>}
                    {service.number === "01" && <Link href="/services/ai-consulting" className="text-bone underline decoration-survey underline-offset-4 transition-colors hover:text-survey">Explore AI consulting ↗</Link>}
                    {service.number === "01" && <Link href="/services/ai-automation" className="text-bone underline decoration-survey underline-offset-4 transition-colors hover:text-survey">Explore AI automation ↗</Link>}
                    {service.number === "01" && <Link href="/services/ai-implementation" className="text-bone underline decoration-survey underline-offset-4 transition-colors hover:text-survey">Explore AI implementation ↗</Link>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-line bg-ink-2/70">
          <div className="shell grid gap-10 py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24 lg:py-28">
            <h2 className="h2 max-w-[12ch] text-bone">Start with the work.</h2>
            <div className="max-w-[40rem]">
              <p className="lede">Tell us what you want to build. The fit check leads to a call if the project matches our work.</p>
              <Link href="/#fit" className="mt-8 inline-block text-bone underline decoration-survey underline-offset-8 transition-colors hover:text-survey">Start the fit check ↗</Link>
              <p className="mt-8 border-t border-line pt-6 text-[0.9rem] text-bone-dim">Edencorp is not a registered legal entity.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
