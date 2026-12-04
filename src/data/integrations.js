// ─────────────────────────────────────────────────────────────────────────────
// Enterprise Integrations page content. Edit here – no component changes needed.
// ─────────────────────────────────────────────────────────────────────────────

export const hero = {
  eyebrow: "Solutions · Enterprise Integrations",
  title: "Connecting Your HR Technology Ecosystem.",
  text: "Techlinx complements standard platform connectors with implementation, troubleshooting, validation and custom integration engineering — for when enterprise requirements extend beyond standard configurations.",
};

// Positioning: where standard connectors end and Techlinx begins.
export const positioning = {
  eyebrow: "Our Role",
  title: "Standard connectors get you started. Techlinx takes you the rest of the way.",
  text: "We don't replace your platform's connectors — we make sure they are configured, validated and supported properly, and we engineer what they can't cover.",
  standard: {
    title: "What standard connectors cover",
    points: [
      "Pre-built connections to commonly used systems",
      "Standard field sets and default workflows",
      "Configuration-driven setup",
    ],
  },
  beyond: {
    title: "Where enterprise requirements extend",
    points: [
      "Custom fields, objects and business rules",
      "Systems without an available connector",
      "Complex data transformation and multi-region rules",
      "Error recovery, regression coverage and monitoring",
    ],
  },
};

// The service table (content supplied by Techlinx).
export const tableHeaders = ["Service Area", "What Techlinx Delivers"];
export const services = [
  { icon: "plug", area: "Standard connector implementation", delivers: "Configuration and validation of available connectors." },
  { icon: "code", area: "Custom integration", delivers: "APIs and custom interfaces where required." },
  { icon: "mapping", area: "Data mapping", delivers: "Field mapping, transformation and validation." },
  { icon: "wrench", area: "Troubleshooting", delivers: "Error analysis, root-cause investigation and recovery support." },
  { icon: "flask", area: "Integration testing", delivers: "Functional, end-to-end and regression testing." },
  { icon: "activity", area: "Ongoing monitoring", delivers: "Integration health checks and operational oversight." },
];

export const lifecycle = [
  { step: "01", title: "Discover & Scope", text: "Map your systems, data flows and requirements; separate what connectors cover from what needs engineering." },
  { step: "02", title: "Configure or Build", text: "Implement standard connectors and build custom APIs or interfaces where required." },
  { step: "03", title: "Map & Transform", text: "Define field mappings and transformation rules, and validate data end to end." },
  { step: "04", title: "Test & Validate", text: "Functional, end-to-end and regression testing before every release." },
  { step: "05", title: "Monitor & Support", text: "Health checks, error analysis and recovery support once integrations are live." },
];

// Generic system categories (no vendor claims).
export const ecosystem = [
  { icon: "users", title: "ATS & Recruiting Systems", text: "Candidate, requisition and application data kept consistent across systems." },
  { icon: "building", title: "HRIS & Core HR", text: "Employee, organization and position data flowing in both directions." },
  { icon: "clipboard", title: "Assessment & Interview Tools", text: "Results and status updates returned to the recruiter workflow." },
  { icon: "shield", title: "Screening & Onboarding", text: "Background checks and onboarding handoffs without manual re-entry." },
  { icon: "key", title: "Identity & Single Sign-On", text: "Secure, role-based access across your HR technology stack." },
  { icon: "chart", title: "Analytics & Data Platforms", text: "Clean, validated data delivered to reporting and warehouse tools." },
];

export const scenarios = [
  { title: "The connector doesn't cover your requirement", text: "Custom fields, objects or workflows that fall outside standard configuration." },
  { title: "An integration fails intermittently", text: "Errors that are hard to reproduce and need structured root-cause investigation." },
  { title: "Data isn't landing as expected", text: "Mismatched fields, dropped records or transformation rules that need validating." },
  { title: "Upgrades put integrations at risk", text: "Releases that need regression coverage so working connections stay working." },
];
