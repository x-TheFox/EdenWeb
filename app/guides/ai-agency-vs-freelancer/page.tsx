import type { Metadata } from "next";
import { BuyerComparison } from "@/components/sections/buyer-comparison";

export const metadata: Metadata = {
  title: "AI agency vs freelancer: which fits your build?",
  description: "Compare an AI development agency with a freelancer by project scope, review, handover, and ongoing support.",
  alternates: { canonical: "/guides/ai-agency-vs-freelancer" },
};

export default function Page() {
  return <BuyerComparison
    eyebrow="AI agency or freelancer"
    title="Match the builder to the job."
    intro="A focused task and a connected AI system place different demands on the people who build and support them."
    image="/scene/poster-own.webp"
    points={[
      { number: "01", title: "A freelancer can suit a narrow task", body: "A clear prototype, integration, or specialist fix may need one accountable person. Agree on access, tests, and delivery before work starts." },
      { number: "02", title: "An agency can carry a wider build", body: "A project that needs discovery, design, software, AI, review, and handover may need several skills. Ask who does each part rather than assuming a larger team guarantees quality." },
      { number: "03", title: "Compare the actual proposals", body: "Give both candidates the same task. Compare scope, responsibility, source-code handover, support, and model usage. A low initial quote may leave more work with your team." },
    ]}
    conclusion="Start with the smallest useful build. Ask each candidate to show what they will deliver, what you must provide, and what happens after launch."
  />;
}
