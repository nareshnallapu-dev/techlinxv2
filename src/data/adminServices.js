// ─────────────────────────────────────────────────────────────────────────────
// Phenom Admin Services page content. Edit here – no component changes needed.
// NOTE: the four headline figures in `stats` were supplied in the design brief.
// Please confirm they are accurate and can be published before going live.
// ─────────────────────────────────────────────────────────────────────────────

export const hero = {
  eyebrow: "Managed Services · Phenom Admin",
  title: "Phenom Admin Services",
  tagline: "Your Dedicated Phenom Admin Team — Faster Than Support, Designed For Day-To-Day Ownership.",
  text: "We manage platform stability, configuration, and optimization, including Applied AI, enabling teams to focus on hiring outcomes.",
};

export const stats = [
  { value: "10+", label: "Years of Experience" },
  { value: "200+", label: "Successful Implementations" },
  { value: "Same-Day", label: "Turnaround Time" },
  { value: "100%", label: "Dedicated Resources" },
];

export const governance =
  "Governance so recruiters and marketers focus on hiring top talent, not administration.";

export const challenges = {
  eyebrow: "Customer Challenges",
  title: "Why Admin Services?",
  items: [
    { icon: "bulb", title: "Limited Expertise", text: "Gaps in platform knowledge lead to underutilized features, limited automation and suboptimal configurations." },
    { icon: "megaphone", title: "Marketing Teams Distracted", text: "Routine CMS updates pull marketing teams away from strategic initiatives." },
    { icon: "users", title: "Recruiters Doing Admin", text: "Administrative work pulls recruiters away from hiring top talent." },
    { icon: "clock", title: "Slow Turnarounds", text: "Ticket queues delay critical updates, impacting campaign velocity and hiring timelines." },
    { icon: "link", title: "Integration Gaps", text: "ATS and CRM integrations lack proactive monitoring, causing silent failures and data sync issues." },
    { icon: "trend", title: "Missed Opportunities", text: "New platform features go unused due to lack of enablement and strategic guidance on adoption." },
  ],
};

export const portfolio = {
  eyebrow: "Our Solution",
  title: "Comprehensive Service Portfolio",
  items: [
    {
      icon: "edit",
      title: "CMS Management",
      points: [
        "Content updates and optimization",
        "Design Studio themes & landing pages management across your locales",
        "Chatbot management and configurations",
      ],
    },
    {
      icon: "bolt",
      title: "Workflows & Automation",
      points: [
        "Hiring and CRM workflows, including automation of process flows, aligned with your ATS or Phenom Hire",
        "AI-enabled interview scheduling and workflow automation aligned to recruiter operations",
        "Administrative management of fields, campaigns, email templates, events modules and campus hiring",
      ],
    },
    {
      icon: "share",
      title: "Integration Monitoring",
      points: [
        "End-to-end ATS integration oversight, including workflow and field mapping updates",
        "Proactive integration health monitoring and issue resolution",
        "Expert guidance on configuring ATS integrations within Phenom",
      ],
    },
    {
      icon: "box",
      title: "Release Management",
      points: [
        "Release analysis of product releases, including new Applied AI capabilities, with structured rollout and adoption guidance",
        "Sandbox testing and validation of applicable features prior to production rollout",
        "Advisory-led enablement to improve hiring velocity while maintaining platform stability",
      ],
    },
    {
      icon: "book",
      title: "Enablement & Support",
      points: [
        "Dedicated admin for day-to-day platform support",
        "Admin enablement, role assignment and permission management (Service Hub)",
        "Reporting support and insights from Analytics and CRM",
      ],
    },
    {
      icon: "user",
      title: "Dedicated Admin",
      points: [
        "Named admin resource as your single point of contact",
        "Hands-on ownership with prioritized turnaround",
        "Priority handling across CMS, CRM, workflows, integrations and releases",
      ],
    },
  ],
};

export const comparison = {
  eyebrow: "Detailed Comparison",
  title: "Regular Support vs. Our Admin Services",
  columns: ["Dimension", "Regular Support", "Our Services"],
  rows: [
    ["Point of Contact", "Shared support queue", "Dedicated named admin resource"],
    ["Support Model", "Ticket-based, reactive", "Embedded, proactive ownership"],
    ["Turnaround Time", "Days to weeks", "Same-day / Prioritized turnaround"],
    ["CMS Edits", "Guidance-focused", "Hands-on execution"],
    ["CRM Configurations", "Limited support", "Fully managed and optimized"],
    ["Product Releases", "Informational", "Analyzed, tested, and guided rollout"],
  ],
};

export const tiers = {
  eyebrow: "Flexible Engagement Models",
  title: "Choose Your Service Tier",
  text: "All tiers include a dedicated admin, with reporting cadence and engagement depth scaling by tier.",
  items: [
    {
      name: "Admin Lite",
      desc: "For small teams with foundational admin needs",
      points: ["CMS content updates and optimization", "Design Studio themes and landing page management", "Chatbot configuration"],
    },
    {
      name: "Admin Plus",
      desc: "For growing teams scaling workflows and automation",
      points: [
        "Everything in Admin Lite",
        "Hiring and CRM workflows aligned with your ATS or Phenom Hire",
        "CRM automation (process flows, email templates, fields)",
        "Administrative setup of hiring campaigns and events",
      ],
    },
    {
      name: "Admin Pro",
      desc: "Designed for enterprises managing integrations and advanced hiring operations",
      popular: true,
      points: [
        "Everything in Admin Plus",
        "Proactive integration monitoring and issue resolution",
        "Monthly release analysis and guided feature rollout",
        "Platform health monitoring and stability oversight",
      ],
    },
    {
      name: "Admin Elite",
      desc: "For strategic platform ownership and optimization",
      points: [
        "Everything in Admin Pro",
        "Full platform governance and operating model",
        "Advanced enablement programs and adoption support",
        "Ongoing strategic advisory and roadmap alignment",
      ],
    },
  ],
};

export const healthReview = {
  title: "Get a Clear View of Your Phenom Platform Health",
  text: "Start with a complimentary platform health review, then engage through a flexible service model aligned to your operational needs.",
  steps: [
    {
      title: "Step 1: Platform Health Review",
      points: [
        "CMS hygiene",
        "CRM configurations and workflow effectiveness",
        "Integration risks, data stability, and feature adoption gaps",
      ],
    },
    {
      title: "Step 2: Why Organizations Choose Us",
      points: [
        "10+ years of platform expertise",
        "200+ successful implementations",
        "Integration specialists with leading ATS platforms",
        "Enterprise-grade service delivery",
        "Agile & customer-centric approach",
      ],
    },
    {
      title: "Step 3: Proven Value in Action",
      points: [
        "Faster CMS execution through dedicated admin ownership",
        "Fewer production issues through proactive integration monitoring, ensuring seamless recruiter and candidate experiences across AI-enabled workflows",
        "Faster feature adoption through guided release analysis and rollout",
      ],
    },
  ],
  cta: "Request a Platform Health Review",
};
