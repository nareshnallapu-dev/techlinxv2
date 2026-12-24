import { ArrowRight, Layers, Network, ShieldCheck, Sparkles, Rotate3D } from "lucide-react";
import PhenomMark from "./PhenomMark.jsx";


const solutions = [
  {
    icon: Rotate3D,
    title: "Implementation & Transformation",
    text: "HR technology consulting, solution design, platform implementation, configuration and enterprise transformation",
    featured: false,
    href: "/solutions/enterprise-solutions"
  },
  {
    icon: Layers,
    title: "Managed Services",
    text: "Platform administration, production support, enhancements, release management and ongoing operational support.",
    href: "/services/collaborative-managed-services"
  },
  {
    icon: Network,
    title: "Integration Engineering",
    text: "Enterprise API integrations, ATS, assessment and background verification connectivity, authentication and data orchestration.",
    href: "/solutions/enterprise-integrations"
  },
  {
    icon: Sparkles,
    title: "Delivery Excellence & Quality Assurance",
    text: "Project governance, risk management, functional and integration testing, automation, UAT and go-live readiness.",
    href: "/services/qa-engineering"
  },
  {
    icon: ShieldCheck,
    title: "Optimization & Innovation",
    text: "Workflow optimization, process automation, experience enhancements and AI-driven solutions.",
    href: "/solutions/ai-automation"
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="scroll-mt-16 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Our Solutions</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            End-to-End HR Technology Services
          </h2>
          <p className="mt-4 text-slate-600">
            Specialist consulting, implementation and managed services to help you get the most
            from your HR technology investment.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {solutions.map(({ icon: Icon, title, text, featured, href }) => (
            <a
              key={title}
              href={href}
              onClick={(e) => e.preventDefault()}
              className={`group flex flex-col rounded-xl border p-6 transition hover:-translate-y-1 hover:shadow-card ${
                featured
                  ? "border-brand-100 bg-gradient-to-b from-brand-100 to-brand-50"
                  : "border-slate-200 bg-white"
              }`}
            >
              <Icon className="h-9 w-9 text-brand-700" strokeWidth={1.6} />
              <h3 className="mt-5 text-lg font-bold leading-snug text-brand-900">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{text}</p>
              <span className="mt-6 inline-flex h-8 w-8 items-center justify-center rounded-full border border-brand-300 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                <ArrowRight className="h-4 w-4" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
