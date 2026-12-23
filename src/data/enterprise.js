// ─────────────────────────────────────────────────────────────────────────────
// Enterprise Solutions page content. Edit here – no component changes needed.
// Items marked [PLACEHOLDER] are samples: replace with real clients, quotes,
// contact details and figures before going live.
// ─────────────────────────────────────────────────────────────────────────────

export const hero = {
  eyebrow: "Solutions · Enterprise",
  title: "Enterprise HR Technology Solutions",
  text: "One partner to implement, integrate, automate and run your talent acquisition platform at enterprise scale — with deep Phenom expertise and engineering discipline behind every release.",
};

// [PLACEHOLDER] client logos – replace the files in public/images/clients/ with
// real logos you have permission to show (SVG or PNG, transparent background,
// roughly 160x64), or edit this list to point at your own filenames.
export const clients = [
  { name: "Client 1", logo: "https://m5zx0pfcd8hrax5s.public.blob.vercel-storage.com/partnerlogos/cadila.svg" },
  { name: "Client 2", logo: "https://m5zx0pfcd8hrax5s.public.blob.vercel-storage.com/partnerlogos/capstone.webp" },
  { name: "Client 3", logo: "https://m5zx0pfcd8hrax5s.public.blob.vercel-storage.com/partnerlogos/idfc.webp" },
  { name: "Client 4", logo: "https://m5zx0pfcd8hrax5s.public.blob.vercel-storage.com/partnerlogos/lineage.png" },
  { name: "Client 5", logo: "https://m5zx0pfcd8hrax5s.public.blob.vercel-storage.com/partnerlogos/mvw.png" },
  { name: "Client 7", logo: "https://m5zx0pfcd8hrax5s.public.blob.vercel-storage.com/partnerlogos/quest_global.svg" },
  { name: "Client 8", logo: "https://m5zx0pfcd8hrax5s.public.blob.vercel-storage.com/partnerlogos/technet.svg" },
  { name: "Client 9", logo: "https://m5zx0pfcd8hrax5s.public.blob.vercel-storage.com/partnerlogos/tessolve.svg" },
  { name: "Client 10", logo: "https://m5zx0pfcd8hrax5s.public.blob.vercel-storage.com/partnerlogos/xoriant.webp" },
];

export const problems = [
  {
    icon: "layers",
    title: "Platform Sprawl & Disconnected Data",
    points: [
      "Recruiting tools that don't talk to each other",
      "Manual re-entry between ATS, HRIS and CRM",
      "No single, trusted view of the talent pipeline",
    ],
  },
  {
    icon: "clock",
    title: "Slow, Risky Implementations",
    points: [
      "Go-lives that slip past agreed dates",
      "Requirements lost between teams and vendors",
      "Projects that stall once the consultants leave",
    ],
  },
  {
    icon: "wallet",
    title: "Hidden Maintenance Costs",
    points: [
      "Ad-hoc fixes billed outside any plan",
      "Unused licences and half-adopted features",
      "No visibility into the true cost of ownership",
    ],
  },
  {
    icon: "globe",
    title: "Inconsistent Regional Rollouts",
    points: [
      "Different configurations in every country",
      "Compliance and language gaps across regions",
      "Support that only covers one time zone",
    ],
  },
  {
    icon: "users",
    title: "Limited Internal Bandwidth",
    points: [
      "HR and IT teams stretched across projects",
      "Platform knowledge held by one or two people",
      "Slow turnaround on small but urgent changes",
    ],
  },
  {
    icon: "bug",
    title: "Release & Upgrade Anxiety",
    points: [
      "Changes that break working recruiter flows",
      "Little regression testing before release",
      "Fear of vendor upgrades delaying improvements",
    ],
  },
];

export const solutions = [
  {
    tag: "PHENOM SOLUTIONS",
    icon: "phenom",
    image: "/images/solutions/phenom.svg",
    title: "Phenom Implementation & Optimization",
    text: "From discovery to go-live and beyond, our Phenom specialists configure the platform around your hiring process and keep improving it.",
    points: ["Career sites, CRM, scheduling and analytics", "Multi-region and multi-language rollouts", "Upgrade and new-feature adoption planning"],
    cta: "Plan Your Phenom Program",
  },
  {
    tag: "INTEGRATIONS",
    icon: "network",
    image: "/images/solutions/integrations.svg",
    title: "HR Technology Integration Engineering",
    text: "Connect Phenom with your ATS, HRIS, assessment and background-check systems so data flows without manual effort.",
    points: ["API, middleware and data-pipeline design", "SSO and secure data synchronization", "Monitoring and error handling built in"],
    cta: "Connect Your Ecosystem",
  },
  {
    tag: "AI & AUTOMATION",
    icon: "sparkles",
    image: "/images/solutions/ai-automation.svg",
    title: "Intelligent Recruiting Workflows",
    text: "Automate repetitive recruiter and candidate steps to cut time-to-hire and improve the candidate experience.",
    points: ["Automated screening and communication flows", "Smart routing, reminders and follow-ups", "Chat and self-service experiences"],
    cta: "Automate Your Workflows",
  },
  {
    tag: "QA & ENGINEERING",
    icon: "shield",
    image: "/images/solutions/qa.svg",
    title: "Quality Assurance & Release Validation",
    text: "A dedicated QA practice so every configuration change and platform upgrade ships with confidence.",
    points: ["Test strategy and regression automation", "UAT coordination and release gates", "Post-release verification and reporting"],
    cta: "Strengthen Your Releases",
  },
  {
    tag: "MANAGED SERVICES",
    icon: "headset",
    image: "/images/solutions/managed-services.svg",
    title: "Ongoing Administration & Support",
    text: "A managed services team that runs, supports and continuously optimizes your platform after go-live.",
    points: ["Day-to-day administration and tuning", "Tiered support with clear response targets", "Roadmap reviews and optimization sprints"],
    cta: "Explore Managed Services",
  },
  {
    tag: "ANALYTICS & REPORTING",
    icon: "chart",
    image: "/images/solutions/analytics.svg",
    title: "Hiring Analytics & Reporting",
    text: "Turn platform data into dashboards that show funnel health, recruiter productivity and candidate experience.",
    points: ["Funnel, source and time-to-hire dashboards", "Executive and recruiter-level views", "Data quality checks across systems"],
    cta: "See Your Hiring Data",
  },
  {
    tag: "SECURITY & GOVERNANCE",
    icon: "lock",
    image: "/images/solutions/security.svg",
    title: "Data Security & Governance",
    text: "Privacy-aware design and clear governance so enterprise platforms stay compliant as they scale.",
    points: ["Role-based access and audit-ready configuration", "GDPR-conscious data handling", "Change control and documentation"],
    cta: "Review Your Governance",
  },
];

export const onboarding = {
  title: "End-to-End Enterprise Delivery, From Kick-off to Run",
  text: "One accountable team covers discovery, implementation, integration, testing and managed operations — so there are no handover gaps between vendors.",
  chips: ["Discovery & Design", "Configuration", "Integration", "Testing & UAT", "Go-live", "Managed Services"],
};

// Techlinx vs typical alternatives – qualitative, no invented numbers.
export const comparison = [
  ["Lifecycle ownership", "Implementation through managed services", "Project-only; handover at go-live"],
  ["Platform specialization", "Deep Phenom expertise", "Generalist HR tech consultants"],
  ["Integration engineering", "In-house integration engineers", "Outsourced or custom per project"],
  ["QA & release validation", "Dedicated QA practice", "Ad-hoc testing by the client"],
  ["Automation & AI workflows", "Built into delivery", "Priced as a separate add-on"],
  ["Ongoing support", "Managed services team", "Ticket-based, break-fix only"],
  ["Regional coverage", "US, Europe and Middle East", "Single region or time zone"],
  ["Governance", "One accountable engagement lead", "Several vendors to coordinate"],
  ["Scalability", "Squads that scale per program", "Fixed team sizes"],
  ["Privacy & compliance", "GDPR-conscious design", "Varies by vendor"],
];

export const capabilities = [
  { n: "01", title: "Faster Time-to-Value", points: ["Proven implementation playbooks", "Parallel configuration and integration workstreams", "Clear milestones and governance"] },
  { n: "02", title: "Predictable Costs", points: ["Defined scope and transparent plans", "Managed services instead of ad-hoc fixes", "Fewer surprises at upgrade time"] },
  { n: "03", title: "Enterprise Scalability", points: ["Multi-region, multi-language rollouts", "Squads that flex with program size", "Standardized configuration patterns"] },
  { n: "04", title: "Better Candidate Experience", points: ["Faster, more personal communication", "Mobile-friendly career experiences", "Fewer drop-offs in the funnel"] },
  { n: "05", title: "Consistent Quality", points: ["Regression-tested releases", "Documented configuration and change control", "Repeatable delivery standards"] },
  { n: "06", title: "Data-Driven Decisions", points: ["Unified reporting across systems", "Funnel and source insights", "Continuous optimization reviews"] },
];

// Only figures already shown on the home page / About page.
export const impact = [
  { value: 12, suffix: "+", label: "Years of Phenom experience" },
  { value: 200, suffix: "+", label: "Implementations delivered" },
  { value: 3, suffix: "", label: "Regions served: US, Europe, Middle East" },
  { value: 5, suffix: "", label: "Service lines under one team" },
];

// [PLACEHOLDER] testimonials – replace with real, approved customer quotes.
export const testimonials = [
  {
    quote: "[Add an approved customer quote about the implementation experience here.]",
    name: "[Customer Name]",
    role: "[Title, Company]",
  },
  {
    quote: "[Add an approved customer quote about integrations or managed services here.]",
    name: "[Customer Name]",
    role: "[Title, Company]",
  },
  {
    quote: "[Add an approved customer quote about quality, support or outcomes here.]",
    name: "[Customer Name]",
    role: "[Title, Company]",
  },
];

export const faqs = [
  {
    q: "What does an enterprise HR technology partner do?",
    a: "An enterprise HR technology partner implements, integrates, tests and runs your talent acquisition platform. Techlinx covers the full lifecycle — configuration, integration engineering, QA and managed services — so one accountable team owns the outcome.",
  },
  {
    q: "How does automation improve hiring efficiency?",
    a: "Automation removes repetitive steps such as screening communication, reminders, status updates and data re-entry. Recruiters spend more time with candidates, and candidates get faster, more consistent responses.",
  },
  {
    q: "What should enterprise recruiting platforms be able to do?",
    a: "At minimum: scale across regions and languages, integrate with your ATS and HRIS, support role-based access and audit trails, offer reliable analytics, and allow safe upgrades through proper testing and release control.",
  },
  {
    q: "How do large organizations manage high-volume hiring?",
    a: "By standardizing workflows, automating early-funnel steps, integrating systems so data flows without manual work, and monitoring funnel metrics. A managed services team keeps the platform tuned as volumes change.",
  },
  {
    q: "How can we reduce time-to-hire with our current platform?",
    a: "Start with an optimization review: remove bottlenecks in approvals and scheduling, automate communications, fix integration gaps and improve recruiter adoption. Many gains come from better use of the platform you already own.",
  },
  {
    q: "What is the difference between an ATS and a talent experience platform like Phenom?",
    a: "An ATS focuses on tracking applicants and compliance records. A talent experience platform adds candidate-facing experiences such as career sites, CRM, personalization, scheduling and analytics. They typically work together, which is why integration matters.",
  },
  {
    q: "Do you support platforms and systems beyond Phenom?",
    a: "Phenom is our core specialization. Our integration and QA teams also work with the surrounding HR systems your Phenom deployment connects to. Contact us with your stack and we will confirm scope.",
  },
  {
    q: "How do engagements start?",
    a: "With a short discovery conversation about your platform, goals and constraints. From there we propose a scoped plan — implementation, integration, optimization or managed services — with clear milestones.",
  },
];

// [PLACEHOLDER] contact details – replace with your real offices and numbers.
export const contact = {
  offices: [
    { region: "United States", address: "[Office address]" },
    { region: "Europe", address: "[Office address]" },
    { region: "Middle East", address: "[Office address]" },
  ],
  phone: "[+00 000 000 0000]",
  email: "[hello@yourdomain.com]",
};
