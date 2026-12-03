import type { Metadata } from "next";
import Image from "next/image";
import { AsyncApplyCard } from "@/components/careers/AsyncApplyCard";
import { CommissionCalculator } from "@/components/careers/CommissionCalculator";
import { SiteNav } from "@/components/nav/site-nav";
import { Footer } from "@/components/sections/footer";
import { PrimaryAnchor, TextLink } from "@/components/ui/button";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const PAGE_TITLE = "Careers: Founding Closers & Outbound Setters";
const PAGE_DESCRIPTION =
  "100% uncapped commission B2B revenue partnerships at Edencorp. Sell credited NDA diagnostic audits ($2K-$5K) and 100%-owned custom AI storefronts ($15K-$50K+).";
const CANONICAL_URL = `${site.url}/careers`;
const OG_IMAGE_URL = `${site.url}/opengraph-image`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: CANONICAL_URL },
  openGraph: {
    type: "website",
    url: CANONICAL_URL,
    siteName: site.name,
    title: `${PAGE_TITLE} | ${site.name}`,
    description: PAGE_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "Edencorp Careers. Built for your ground. Nobody else's.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PAGE_TITLE} | ${site.name}`,
    description: PAGE_DESCRIPTION,
    images: [OG_IMAGE_URL],
  },
};

const roles = [
  {
    code: "Role 01",
    title: "Founding High-Ticket Closer",
    rate: "15%-20% Uncapped",
    summary:
      "On collected revenue across $2,000-$5,000 credited NDA diagnostic audits and $15,000-$50,000+ custom storefront builds.",
    math: "One $30K build = $4,500-$6,000 payout",
    points: [
      "Own discovery-to-close conversations with founders, COOs, and department heads.",
      "Pair directly with founding engineers to scope credited NDA audits without bloated retainers.",
      "Walk qualified buyers through fixed-price private feature storefronts to checkout.",
    ],
  },
  {
    code: "Role 02",
    title: "Outbound Appointment Setter",
    rate: "7%-10% Uncapped",
    summary: "On every originated audit and downstream storefront build.",
    math: "One $25K build = $1,750-$2,500 payout",
    points: [
      "Run direct outbound into operators burning cash on repetitive support, data entry, and ops.",
      "Filter for decision-makers with live bottlenecks and real capital, never unqualified volume.",
      "Earn full downstream attribution across the 90-day audit-to-storefront conversion window.",
    ],
  },
];

const advantages = [
  {
    step: "01 / The Wedge",
    title: "Credited NDA Audit ($2K-$5K)",
    body: "Credited 100% toward whatever the client builds, protected by upfront NDA. Serious buyers get full diagnostic clarity with zero wasted deposit.",
  },
  {
    step: "02 / The Hook",
    title: "Private Amazon-Style Feature Storefront ($15K-$50K+)",
    body: "Instead of a vague 40-page PDF proposal, clients browse custom-scoped AI copilots and autonomous pipelines (Customer Support, Data Entry, Outbound Sales, Back-Office Ops, QA) with fixed per-feature pricing and check out what fits their budget.",
  },
  {
    step: "03 / The Kill Shot",
    title: "100% Ownership, Zero Lock-In",
    body: "Deployed directly into the client's own cloud or VPC with full source code handover, Zero Data Retention (ZDR), and BYOK or prepaid hard-cap usage wallets.",
  },
];

const whatYouGet = [
  "90-day audit-to-build attribution window across every originated deal.",
  "Zero clawback after client delivery sign-off.",
  "Direct access to founding engineers for rapid technical scoping.",
  "100% async operations. No pointless internal standups or pipeline theater.",
];

const disqualifiers = [
  "Anyone looking for a base salary, draw, or paid ramp.",
  "Anyone who sends generic resumes or padded decks.",
  "Anyone who asks to \"hop on a quick intro call.\"",
];

export default function CareersPage() {
  return (
    <>
      <SiteNav />
      <main id="main" className="overflow-x-clip">
        <section className="shell grid items-center gap-12 pb-16 pt-28 md:pb-24 md:pt-36 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="max-w-[46rem]">
            <p className="annot inline-flex items-center gap-2.5 rounded-[var(--radius-surface)] border border-survey/45 bg-survey/[0.06] px-3.5 py-1.5 text-survey sm:rounded-full sm:px-4">
              <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-survey" />
              SELECTIVE REVENUE PARTNERSHIPS · 2 SEATS PER TERRITORY
            </p>
            <h1 className="display mt-7 max-w-[14ch] text-[clamp(2.65rem,5.4vw,5.25rem)] text-bone">
              Stop pitching bloated AI retainers that nobody buys.
            </h1>
            <p className="lede mt-7 max-w-[39rem]">
              Generic AI agency seats are unclosable. Founders and COOs are tired of fragile no-code templates, monthly
              lock-in, and black-box data traps. Edencorp (
              <span className="font-mono text-[0.95em] text-bone">edencorp.org</span>) built the opposite: credited NDA
              audits, private fixed-price feature storefronts, and 100%-owned systems deployed in the client&rsquo;s own
              cloud.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <PrimaryAnchor href="#apply" icon="arrow">
                Apply async
              </PrimaryAnchor>
              <TextLink href="#calculator">Run the commission math</TextLink>
            </div>
          </div>

          <div className="overflow-hidden rounded-[var(--radius-surface)] border border-line bg-ink-2">
            <div className="relative">
              <Image
                src="/scene/poster-lots.webp"
                alt="Edencorp's cultivated field divided into fixed-price operational plots"
                width={1000}
                height={1100}
                className="aspect-[4/4.1] w-full object-cover"
                priority
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
            </div>
            <dl className="grid grid-cols-2 gap-4 border-t border-line bg-ink-2 px-5 py-4 font-mono text-[0.78rem]">
              <div>
                <dt className="annot text-moss">Audit wedge</dt>
                <dd className="mt-1 text-bone">$2,000-$5,000 (100% credited)</dd>
              </div>
              <div>
                <dt className="annot text-moss">Storefront build</dt>
                <dd className="mt-1 text-survey">$15,000-$50,000+</dd>
              </div>
            </dl>
          </div>
        </section>

        <section id="roles" className="border-y border-line bg-ink-2/70 py-20 lg:py-24">
          <div className="shell">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="annot text-survey">Two seats. Clear economics.</p>
                <h2 className="h2 mt-4 max-w-[16ch] text-bone">
                  Paid on collected revenue.
                </h2>
              </div>
              <p className="lede max-w-[30rem]">
                Built for your ground. Nobody else&rsquo;s. Clean attribution from initial diagnostic audit through
                storefront checkout.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {roles.map((role) => (
                <div
                  key={role.code}
                  className="flex flex-col justify-between rounded-[10px] border border-line-strong bg-ink p-7 md:p-9"
                >
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-5">
                      <span className="annot text-moss">{role.code}</span>
                      <span className="font-mono text-[1.05rem] font-medium text-survey">{role.rate}</span>
                    </div>
                    <h3 className="h3 mt-6 text-bone">{role.title}</h3>
                    <p className="mt-3 text-bone-dim">{role.summary}</p>
                    <div className="mt-6 rounded-[var(--radius-surface)] border border-survey/35 bg-survey/[0.06] px-4 py-3.5">
                      <p className="annot text-moss">Unit math</p>
                      <p className="tabular mt-1 font-mono text-[1rem] text-survey">{role.math}</p>
                    </div>
                    <ul className="mt-7 grid gap-3.5 text-[0.95rem] text-bone-dim">
                      {role.points.map((point) => (
                        <li key={point} className="flex gap-3">
                          <span aria-hidden className="mt-[0.75em] h-px w-5 shrink-0 bg-survey" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="calculator" className="py-20 lg:py-28">
          <div className="shell">
            <div className="max-w-[44rem]">
              <p className="annot text-survey">Earnings simulator</p>
              <h2 className="h2 mt-4 text-bone">
                Run the numbers on your pipeline.
              </h2>
              <p className="lede mt-4">
                Toggle between Closer and Setter rates, set average storefront deal size, and inspect monthly and annual
                take-home ranges.
              </p>
            </div>
            <div className="mt-10">
              <CommissionCalculator />
            </div>
          </div>
        </section>

        <section id="edge" className="border-y border-line bg-ink-2/70 py-20 lg:py-28">
          <div className="shell">
            <div className="max-w-[44rem]">
              <p className="annot text-survey">Deal architecture</p>
              <h2 className="h2 mt-4 max-w-[16ch] text-bone">
                Why Edencorp closes 3&times; faster.
              </h2>
              <p className="lede mt-4">
                Buyers reject generic AI retainers because the incentives are broken. Our three-step structure removes the
                exact objections that stall B2B deals.
              </p>
            </div>

            <ol className="mt-12 grid gap-px overflow-hidden rounded-[10px] border border-line-strong bg-line lg:grid-cols-3">
              {advantages.map((item) => (
                <li key={item.step} className="flex flex-col bg-ink p-7 md:p-9">
                  <span className="annot text-survey">{item.step}</span>
                  <h3 className="h3 mt-4 text-bone">{item.title}</h3>
                  <p className="mt-4 text-[0.96rem] leading-relaxed text-bone-dim">{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="terms" className="py-20 lg:py-28">
          <div className="shell">
            <div>
              <h2 className="h2 max-w-[16ch] text-bone">
                Straight terms. Hard filter.
              </h2>
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-10">
              <div className="rounded-[10px] border border-line-strong bg-ink-2 p-7 md:p-9">
                <p className="annot text-survey">Alignment</p>
                <h3 className="h3 mt-3 text-bone">What You Get</h3>
                <ul className="mt-7 grid gap-4 border-t border-line pt-6 text-bone-dim">
                  {whatYouGet.map((line) => (
                    <li key={line} className="flex gap-3">
                      <span aria-hidden className="mt-[0.75em] h-px w-5 shrink-0 bg-survey" />
                      <span className="text-bone">{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[10px] border border-line bg-ink-2/50 p-7 md:p-9">
                <p className="annot text-moss">Disqualifiers</p>
                <h3 className="h3 mt-3 text-bone">Who Should Not Apply</h3>
                <ul className="mt-7 grid gap-4 border-t border-line pt-6 text-bone-dim">
                  {disqualifiers.map((line) => (
                    <li key={line} className="flex gap-3">
                      <span aria-hidden className="mt-[0.75em] h-px w-5 shrink-0 bg-moss" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="apply" className="border-t border-line bg-ink-2/70 py-20 lg:py-28">
          <div className="shell">
            <div className="max-w-[44rem]">
              <p className="annot text-survey">Application protocol</p>
              <h2 className="h2 mt-4 max-w-[14ch] text-bone">
                Apply async.
              </h2>
              <p className="lede mt-4">
                If you can handle a skeptical COO objection in four sharp sentences or sixty seconds of audio, launch the
                email template below.
              </p>
            </div>

            <div className="mt-10">
              <AsyncApplyCard />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
