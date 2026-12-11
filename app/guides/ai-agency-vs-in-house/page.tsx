import type { Metadata } from "next";
import { BuyerComparison } from "@/components/sections/buyer-comparison";

export const metadata: Metadata = {
  title: "AI agency vs in-house team: how to choose",
  description: "Compare an AI development agency with an in-house team by ownership, speed, integration, and long-term support.",
  alternates: { canonical: "/guides/ai-agency-vs-in-house" },
};

export default function Page() {
  return <BuyerComparison
    eyebrow="AI agency or in-house team"
    title="Who should build your AI?"
    intro="Choose the team that can own the work after the first launch. A short build and a lasting capability need different support."
    image="/scene/poster-split.webp"
    points={[
      { number: "01", title: "Keep it in-house when the work stays close", body: "An internal team may fit when AI is part of your core product, requirements change often, and you can hire and support the needed skills." },
      { number: "02", title: "Use an agency for a defined build", body: "An outside team can study one task, design the system, connect your tools, and deliver a scoped build. Name who approves changes and owns the result." },
      { number: "03", title: "Plan the handover before starting", body: "Ask either team for source code, documentation, access limits, testing, and a support plan. Check who will maintain the system when the first builder leaves." },
    ]}
    conclusion="Give both options the same task and success checks. Compare the full cost of building, running, and maintaining it."
  />;
}
