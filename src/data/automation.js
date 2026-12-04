// ─────────────────────────────────────────────────────────────────────────────
// AI & Automation page content. Edit here – no component changes needed.
// Wording is deliberately factual: no performance percentages, time-saving or
// productivity claims. Keep it that way unless you can evidence a claim.
// ─────────────────────────────────────────────────────────────────────────────

export const hero = {
  eyebrow: "Solutions · AI & Automation",
  title: "Intelligent HR Workflows. Better Operational Outcomes.",
  text: "We help you get the most from Phenom's AI capabilities and build custom automation around the processes your platform doesn't handle on its own. Two different kinds of work, scoped and delivered separately.",
};

// The two tracks – clearly separated.
export const tracks = {
  eyebrow: "Two Distinct Services",
  title: "Phenom AI and custom automation are not the same thing",
  text: "They need different skills and are scoped separately. Many customers need one, some need both.",
  items: [
    {
      tag: "TRACK 1",
      icon: "sparkles",
      title: "Phenom AI Configuration, Enablement & Optimization",
      text: "Getting value from the AI capabilities that are part of your Phenom platform.",
      bestWhen: "You own Phenom AI features and want them set up properly, understood by your team and reviewed over time.",
      points: [
        "Works inside the Phenom platform",
        "Based on the capabilities in your licence",
        "Configuration, training and tuning",
      ],
      dark: true,
    },
    {
      tag: "TRACK 2",
      icon: "workflow",
      title: "Custom HR Process Automation",
      text: "Rules-based automation that connects systems and removes manual steps around your hiring process.",
      bestWhen: "A process spans several systems, depends on manual re-keying or needs alerts and checks that aren't available out of the box.",
      points: [
        "Built around your specific process",
        "Rules and workflows we design with you",
        "Engineered, tested and supported by Techlinx",
      ],
      dark: false,
    },
  ],
};

// Track 1 detail
export const phenomAI = {
  eyebrow: "Track 1 · Phenom AI",
  title: "Configure, enable, optimize",
  text: "Which AI features are available depends on the Phenom modules your organization has licensed. We start by confirming what you have.",
  stages: [
    {
      icon: "sliders",
      title: "Configuration",
      points: [
        "Confirm which AI-assisted capabilities your licence includes",
        "Configure settings, rules and content inputs to fit your hiring process",
        "Test behaviour with your recruiters before launch",
      ],
    },
    {
      icon: "grad",
      title: "Enablement",
      points: [
        "Train recruiters and administrators on how each feature works",
        "Agree when AI output is used and when a person reviews it",
        "Document configuration decisions for future reference",
      ],
    },
    {
      icon: "trend",
      title: "Optimization",
      points: [
        "Review how features are used, with your team",
        "Adjust configuration based on feedback and changes in your process",
        "Plan for new Phenom releases and capabilities",
      ],
    },
  ],
};

// Track 2 – practical examples (trigger → action → safeguard)
export const automation = {
  eyebrow: "Track 2 · Custom Automation",
  title: "Practical automation for everyday HR operations",
  text: "Typical examples of what we build. Each is designed around your own rules, systems and approvals.",
  examples: [
    {
      icon: "sync",
      title: "Candidate status synchronization",
      trigger: "A candidate's stage changes in one system.",
      action: "The matching status is updated in the connected systems.",
      safeguard: "Mismatches are logged for review rather than overwritten silently.",
    },
    {
      icon: "file",
      title: "Document handling",
      trigger: "A candidate submits, or a recruiter uploads, a document.",
      action: "The file is routed and attached to the correct record.",
      safeguard: "Missing or unreadable files are flagged for follow-up.",
    },
    {
      icon: "bell",
      title: "Recruiter notifications",
      trigger: "A defined event occurs, such as a new application or an overdue feedback task.",
      action: "The responsible recruiter or coordinator is notified.",
      safeguard: "Notification rules are agreed with your team and kept to what is useful.",
    },
    {
      icon: "check",
      title: "Data validation",
      trigger: "A record is created or updated.",
      action: "Required fields, formats and potential duplicates are checked.",
      safeguard: "Records that fail checks are held with the reason recorded.",
    },
    {
      icon: "alert",
      title: "Exception management",
      trigger: "A process step fails or data doesn't match the agreed rules.",
      action: "The exception is queued with context and an owner.",
      safeguard: "Each exception is tracked through to resolution.",
    },
    {
      icon: "siren",
      title: "Integration failure alerts",
      trigger: "An integration job returns an error or stops running.",
      action: "Your support team is alerted with the error details.",
      safeguard: "Recovery steps are documented so issues are handled consistently.",
    },
  ],
};

export const process = [
  { step: "01", title: "Define the use case", text: "Agree the process, the systems involved and what a good outcome looks like." },
  { step: "02", title: "Design the rules", text: "Document triggers, conditions, owners and exceptions with your team." },
  { step: "03", title: "Build & configure", text: "Configure Phenom features or engineer the automation, as the track requires." },
  { step: "04", title: "Test & launch", text: "Test with realistic data and your users before anything goes live." },
  { step: "05", title: "Operate & review", text: "Monitor, support and revisit the design as your process changes." },
];

export const principles = [
  { icon: "user", title: "People stay in control", text: "Automation handles routine steps. Decisions about candidates remain with your recruiters and hiring teams." },
  { icon: "scroll", title: "Documented and auditable", text: "Rules, owners and exceptions are written down, so you can see what the automation does and why." },
  { icon: "scope", title: "Scoped to your licence and systems", text: "We build on what your Phenom licence and connected systems actually support." },
  { icon: "measure", title: "Measured against your goals", text: "We agree how success is measured with you rather than promising generic gains." },
];
