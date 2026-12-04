// ─────────────────────────────────────────────────────────────────────────────
// Case Studies content. Edit this file to complete each story – no component
// changes needed.
//
// HOW TO PUBLISH A STORY
//  1. Replace every "[...]" placeholder with real, customer-approved text.
//     (Anything starting with "[" is shown in grey italics as a placeholder.)
//  2. Add real results to `outcomes` ONLY if they are verified. Every outcome
//     needs a `source` saying how it was verified (e.g. "Customer sign-off",
//     "Project closure report"). Outcomes without a source are not displayed.
//  3. Change `status` from "draft" to "published" – the draft badge disappears.
//
// RULES: anonymize customer names unless the customer has approved being named.
// Never enter illustrative, estimated or example figures as outcomes.
// ─────────────────────────────────────────────────────────────────────────────

export const hero = {
  eyebrow: "Resources · Case Studies",
  title: "Real projects. Verified outcomes.",
  text: "Stories from our HR technology engagements: what the customer needed, how we approached it, what was hard, and what was actually achieved.",
};

export const principles = {
  eyebrow: "How We Publish",
  title: "Our standard for case studies",
  items: [
    { icon: "eye", title: "Anonymized by default", text: "Customer names are withheld unless the customer has approved being named." },
    { icon: "badge", title: "Verified outcomes only", text: "Results appear only when confirmed by the customer or supported by project records." },
    { icon: "ban", title: "No illustrative figures", text: "We never present estimates or examples as actual customer results." },
    { icon: "scale", title: "The hard parts included", text: "Each story covers delivery challenges as well as what went well." },
  ],
};

// status: "draft" shows a "placeholder content" badge until you publish.
export const caseStudies = [
  {
    id: "enterprise-phenom-rollout",
    number: "01",
    status: "draft",
    icon: "rocket",
    service: "Phenom Implementation",
    title: "Enterprise Phenom implementation and rollout",
    profile: {
      industry: "[Customer industry, as approved for publication]",
      size: "[Organization size / profile, e.g. global enterprise]",
      regions: "[Regions in scope]",
    },
    challenge:
      "[Describe the customer's situation before the project: what was not working, what drove the decision, and what had to be true for the programme to succeed.]",
    landscape: ["Phenom", "[Connected systems, e.g. ATS / HRIS]", "[Other relevant technology]"],
    responsibility: [
      "[What Techlinx was accountable for, e.g. configuration, integration, testing]",
      "[Scope boundaries: what stayed with the customer or other vendors]",
    ],
    approach: [
      "[Key design decisions and how the platform was configured]",
      "[How the rollout was phased, e.g. by region or business unit]",
      "[How testing and cut-over were handled]",
    ],
    deliveryChallenges: [
      "[A real obstacle encountered, and how it was resolved]",
      "[A second challenge, e.g. data, timelines, stakeholders, change management]",
    ],
    // Add ONLY verified results, each with a source:
    // { text: "…", source: "Customer sign-off" }
    outcomes: [],
  },
  {
    id: "phenom-workday-integration",
    number: "02",
    status: "draft",
    icon: "network",
    service: "Integrations",
    title: "Phenom and Workday integration and troubleshooting",
    profile: {
      industry: "[Customer industry, as approved for publication]",
      size: "[Organization size / profile]",
      regions: "[Regions in scope]",
    },
    challenge:
      "[Describe the integration need or the problem: for example data not syncing as expected, failures that were hard to diagnose, or requirements the standard connector did not cover.]",
    landscape: ["Phenom", "Workday", "[Middleware or other connected systems, if any]"],
    responsibility: [
      "[What Techlinx owned, e.g. connector configuration, custom integration, root-cause investigation]",
      "[Scope boundaries and who owned each system]",
    ],
    approach: [
      "[How the data flows and field mappings were defined or analysed]",
      "[How errors were investigated and root causes identified]",
      "[How fixes were tested before release]",
    ],
    deliveryChallenges: [
      "[A real obstacle, e.g. access to environments, data quality, coordination between teams]",
      "[A second challenge and how it was resolved]",
    ],
    outcomes: [],
  },
  {
    id: "phenom-managed-administration",
    number: "03",
    status: "draft",
    icon: "headset",
    service: "Managed Services",
    title: "Phenom managed administration and ongoing optimization",
    profile: {
      industry: "[Customer industry, as approved for publication]",
      size: "[Organization size / profile]",
      regions: "[Regions in scope]",
    },
    challenge:
      "[Describe why the customer needed ongoing support: for example limited internal bandwidth, platform knowledge concentrated in a few people, or features going unused after go-live.]",
    landscape: ["Phenom", "[Connected systems]", "[Support or ticketing tools used]"],
    responsibility: [
      "[What the managed service covers, e.g. administration, support, release handling]",
      "[Service model: hours, regions, escalation path]",
    ],
    approach: [
      "[How the service was set up and onboarded]",
      "[How requests, incidents and changes are handled]",
      "[How optimization priorities are reviewed with the customer]",
    ],
    deliveryChallenges: [
      "[A real obstacle, e.g. knowledge transfer, prioritisation, release changes]",
      "[A second challenge and how it was resolved]",
    ],
    outcomes: [],
  },
];

export const closing = {
  title: "Have a similar challenge?",
  text: "Talk to us about your own platform, integrations or support needs.",
};
