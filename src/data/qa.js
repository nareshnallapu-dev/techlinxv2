// ─────────────────────────────────────────────────────────────────────────────
// QA & Engineering page content. Edit here – no component changes needed.
// Wording is factual: no defect-reduction percentages, speed or ROI claims.
// ─────────────────────────────────────────────────────────────────────────────

export const hero = {
  eyebrow: "Solutions · QA & Engineering",
  title: "Quality Engineering for Reliable HR Technology.",
  text: "Structured testing and release validation for your talent acquisition platform and the integrations around it, so changes reach production with evidence behind them.",
};

export const capabilities = {
  eyebrow: "What We Do",
  title: "Four disciplines, one quality practice",
  text: "Each can be engaged on its own or combined into a single release process.",
  items: [
    {
      icon: "api",
      title: "API & Integration Testing",
      text: "Verify that systems exchange the right data in the right format, and that failures are handled properly.",
      points: ["Endpoint and payload checks", "Field mapping and data validation", "Error and retry handling"],
    },
    {
      icon: "list",
      title: "Functional & Regression Testing",
      text: "Confirm that features work as configured, and that existing flows still work after every change.",
      points: ["Recruiter and candidate journeys", "Roles, permissions and notifications", "Repeatable regression packs"],
    },
    {
      icon: "bug",
      title: "UAT Support & Defect Tracking",
      text: "Help your business users validate changes, and keep every issue visible until it is resolved.",
      points: ["UAT scripts and scheduling support", "Defect logging, triage and retest", "Clear status reporting"],
    },
    {
      icon: "rocket",
      title: "Release Validation & Test Automation",
      text: "Check readiness before production, and automate stable, repeated checks where it makes sense.",
      points: ["Pre-release and smoke checks", "Configuration comparison", "Automation where appropriate"],
    },
  ],
};

// Packaged offer
export const offer = {
  badge: "Packaged Offer",
  title: "HR Technology Release Assurance",
  text: "Independent validation of platform changes and integrations before production deployment.",
  cta: "Ask About Release Assurance",
  includesTitle: "What's included",
  includes: [
    "Review of the planned change and its impact on connected systems",
    "Test plan covering the platform and affected integrations",
    "API, functional and regression test execution",
    "UAT coordination and defect tracking through to retest",
    "Release readiness summary to support your go / no-go decision",
  ],
  flowTitle: "How it works",
  flow: [
    { title: "Change review", text: "Understand what is changing and what it touches." },
    { title: "Test planning", text: "Agree scope, environments and test data." },
    { title: "Validation", text: "Execute tests and log any defects." },
    { title: "Retest & report", text: "Confirm fixes and summarize readiness." },
    { title: "Production release", text: "You deploy with a documented validation record." },
  ],
  note: "Scope and effort are agreed per release, based on the size of the change and the number of integrations involved.",
};

// Responsive table
export const tableHeaders = ["Test Type", "Purpose", "Typical Coverage"];
export const testTypes = [
  { icon: "api", type: "API & integration", purpose: "Confirm systems exchange data correctly.", coverage: "Endpoints, payloads, field mapping, error handling." },
  { icon: "list", type: "Functional", purpose: "Confirm features behave as configured.", coverage: "Workflows, forms, permissions, notifications." },
  { icon: "repeat", type: "Regression", purpose: "Confirm existing flows still work after a change.", coverage: "Key recruiter and candidate journeys, integrations." },
  { icon: "check", type: "UAT support", purpose: "Help business users validate the change.", coverage: "Test scripts, scheduling, defect logging, retest." },
  { icon: "rocket", type: "Release validation", purpose: "Check readiness before production.", coverage: "Smoke tests, configuration comparison, rollback readiness." },
  { icon: "cog", type: "Test automation", purpose: "Repeat stable checks consistently.", coverage: "Scripted regression for stable, frequently repeated flows." },
];

// Defect lifecycle
export const defects = {
  eyebrow: "Defect Tracking",
  title: "Every issue visible until it's closed",
  text: "A simple, consistent lifecycle that your team can follow at a glance.",
  stages: [
    { title: "Logged", text: "Recorded with steps to reproduce, evidence and affected area." },
    { title: "Triaged", text: "Reviewed with you to agree severity and priority." },
    { title: "Fixed", text: "Resolved by the responsible team." },
    { title: "Retested", text: "Verified in the test environment." },
    { title: "Closed", text: "Recorded in the final release summary." },
  ],
};

// Automation approach
export const automation = {
  eyebrow: "Test Automation",
  title: "Automate where it helps, not everywhere",
  text: "Automation is valuable when it fits the flow. We decide with you, case by case.",
  good: {
    title: "Good candidates for automation",
    points: ["Flows that are stable and rarely change", "Checks repeated every release", "High-value journeys and key integrations"],
  },
  manual: {
    title: "Better kept manual",
    points: ["Features still being designed or changed", "One-off or rarely used scenarios", "Exploratory and usability checks"],
  },
};

export const scenarios = [
  { icon: "rocket", title: "Platform releases and upgrades", text: "Validate vendor updates before they affect recruiters and candidates." },
  { icon: "api", title: "New integration go-lives", text: "Prove data flows correctly end to end before launch." },
  { icon: "globe", title: "Multi-region configuration changes", text: "Check that changes behave consistently across regions and languages." },
  { icon: "wrench", title: "After an incident or fix", text: "Confirm the fix holds and nothing else has been affected." },
];
