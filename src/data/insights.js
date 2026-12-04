// ─────────────────────────────────────────────────────────────────────────────
// Insights & Articles content. Edit this file to publish – no component changes.
//
// PUBLISHING AN ARTICLE (target: two per month)
//  1. Find the article below (they are listed in intended publishing order).
//  2. Add a `date` ("YYYY-MM-DD") and a `body` (see format below).
//  3. Change `status` from "planned" to "published".
//  The card then links to /resources/insights/<slug> and shows date + reading time.
//
// BODY FORMAT – an array of blocks:
//   { type: "h2", text: "Heading" }
//   { type: "p",  text: "Paragraph." }
//   { type: "ul", items: ["Point one", "Point two"] }
//
// Keep articles practical and factual. Don't publish unverified statistics or
// performance claims.
// ─────────────────────────────────────────────────────────────────────────────

export const hero = {
  eyebrow: "Resources · Insights & Articles",
  title: "Practical insight for HR technology teams.",
  text: "Straightforward articles on implementing, integrating and running talent acquisition platforms, written by the people who do the work. Two new articles every month.",
};

export const categories = [
  "Implementation",
  "Operations",
  "Integrations",
  "Release Management",
  "Data Quality",
];

export const rhythm = {
  eyebrow: "Publishing Rhythm",
  title: "Two articles a month",
  text: "Our first six topics, in the order we plan to publish them.",
};

export const articles = [
  {
    slug: "preparing-for-a-phenom-implementation",
    status: "published",
    category: "Implementation",
    title: "Preparing for a Phenom implementation",
    summary:
      "What to have in place before the project starts, so the implementation team spends its time building rather than waiting.",
    covers: [
      "Defining goals, owners and decision-makers",
      "Inventorying systems, data and integrations early",
      "Preparing content, branding and process inputs",
      "Agreeing a testing and governance approach",
    ],
  date: "2027-01-15",
  body: [
    { type: "h2", text: "Start with clear goals" },
    { type: "p",  text: "Before configuration begins, agree what the platform needs to achieve and who makes the decisions." },
    { type: "h2", text: "Gather your inputs early" },
    { type: "ul", items: [
        "A list of connected systems and data owners",
        "Branding and career-site content",
        "Your current hiring process steps"
    ] },
    { type: "p",  text: "Closing paragraph here." },
  ],
  },
  {
    slug: "what-happens-after-go-live",
    status: "published",
    category: "Operations",
    title: "What happens after go-live",
    summary:
      "Launch is the start of the platform's working life. A look at the support, ownership and review routines that follow.",
    covers: [
      "Hypercare: what it is and how long it should last",
      "Deciding who administers the platform day to day",
      "Managing the post-launch change backlog",
      "Reviewing adoption and planning optimization",
    ],
  date: "2027-01-15",
  body: [
    { type: "h2", text: "Start with clear goals" },
    { type: "p",  text: "Before configuration begins, agree what the platform needs to achieve and who makes the decisions." },
    { type: "h2", text: "Gather your inputs early" },
    { type: "ul", items: [
        "A list of connected systems and data owners",
        "Branding and career-site content",
        "Your current hiring process steps"
    ] },
    { type: "p",  text: "Closing paragraph here." },
  ],
  },
  {
    slug: "phenom-and-workday-integration-requirements",
    status: "published",
    category: "Integrations",
    title: "Phenom and Workday integration requirements",
    summary:
      "The questions to answer before connecting Phenom and Workday, from data flow to access and testing environments.",
    covers: [
      "Which data moves, in which direction, and when",
      "Field mapping and transformation rules",
      "Authentication, access and environments",
      "Error handling and monitoring expectations",
    ],
  date: "2027-01-15",
  body: [
    { type: "h2", text: "Start with clear goals" },
    { type: "p",  text: "Before configuration begins, agree what the platform needs to achieve and who makes the decisions." },
    { type: "h2", text: "Gather your inputs early" },
    { type: "ul", items: [
        "A list of connected systems and data owners",
        "Branding and career-site content",
        "Your current hiring process steps"
    ] },
    { type: "p",  text: "Closing paragraph here." },
  ],
  },
  {
    slug: "common-hr-technology-integration-failures",
    status: "planned",
    category: "Integrations",
    title: "Common HR technology integration failures",
    summary:
      "The recurring reasons integrations break, and the habits that make them easier to prevent and to diagnose.",
    covers: [
      "Mapping mismatches and unexpected data values",
      "Expired credentials and changed permissions",
      "Differences between test and production environments",
      "Failures nobody is alerted to",
    ],
    date: null,
    body: [],
  },
  {
    slug: "phenom-release-management",
    status: "planned",
    category: "Release Management",
    title: "Phenom release management",
    summary:
      "How to keep up with platform releases without disrupting recruiters: planning, testing and communicating each change.",
    covers: [
      "Understanding the vendor release cycle",
      "Testing in a non-production environment first",
      "Building a regression pack for key journeys",
      "Communication and rollback planning",
    ],
    date: null,
    body: [],
  },
  {
    slug: "improving-hr-technology-data-quality",
    status: "planned",
    category: "Data Quality",
    title: "Improving HR technology data quality",
    summary:
      "Practical steps for keeping candidate and employee data accurate across connected HR systems.",
    covers: [
      "Assigning clear ownership for each data set",
      "Validating data at the point of entry",
      "Handling duplicates and mismatched records",
      "Regular checks across integrated systems",
    ],
    date: null,
    body: [],
  },
];
