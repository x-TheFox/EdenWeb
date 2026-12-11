export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/services`, lastModified: new Date("2026-12-11"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/services/ai-agent-development`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/services/ai-development`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/services/ai-integration`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/services/ai-consulting`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/services/ai-automation`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/services/ai-implementation`, lastModified: new Date("2026-11-30"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/services/custom-software-development`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/guides/ai-project-planning`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/guides/custom-ai-project-cost`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/guides/when-to-build-custom-ai`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/guides/when-ai-copilots-do-not-fit`, lastModified: new Date("2026-12-03"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/guides/build-ai-assistant-with-human-review`, lastModified: new Date("2026-12-03"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/guides/how-to-choose-ai-development-agency`, lastModified: new Date("2026-12-11"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/guides/ai-agency-vs-in-house`, lastModified: new Date("2026-12-11"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/guides/ai-agency-vs-freelancer`, lastModified: new Date("2026-12-11"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/privacy`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
