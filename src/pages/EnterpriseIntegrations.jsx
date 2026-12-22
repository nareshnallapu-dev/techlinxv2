import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowLeftRight,
  ArrowRight,
  BarChart3,
  Building2,
  Check,
  ChevronRight,
  ClipboardCheck,
  Code,
  FlaskConical,
  KeyRound,
  Plug,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";
import CTA from "../components/CTA.jsx";
import {
  ecosystem,
  hero,
  lifecycle,
  positioning,
  scenarios,
  services,
  tableHeaders,
} from "../data/integrations.js";

const icons = {
  plug: Plug,
  code: Code,
  mapping: ArrowLeftRight,
  wrench: Wrench,
  flask: FlaskConical,
  activity: Activity,
  users: Users,
  building: Building2,
  clipboard: ClipboardCheck,
  shield: ShieldCheck,
  key: KeyRound,
  chart: BarChart3,
};

const section = "px-4 py-16 sm:px-6 sm:py-20 lg:px-8";
const container = "mx-auto max-w-7xl";

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-slate-600">{text}</p>}
    </div>
  );
}

/* Responsive service table: real <table> from md up, stacked cards on phones */
function ServiceTable() {
  const [colA, colB] = tableHeaders;
  return (
    <>
      {/* Tablet / desktop */}
      <div className="hidden overflow-hidden rounded-xl border border-slate-200 shadow-card md:block">
        <table className="w-full table-fixed border-collapse text-left">
          <caption className="sr-only">Integration service areas and what Techlinx delivers</caption>
          <thead>
            <tr className="bg-brand-900 text-white">
              <th scope="col" className="w-[34%] border-r border-white/25 px-6 py-4 text-sm font-bold uppercase tracking-wide lg:px-8">
                {colA}
              </th>
              <th scope="col" className="px-6 py-4 text-sm font-bold uppercase tracking-wide lg:px-8">
                {colB}
              </th>
            </tr>
          </thead>
          <tbody>
            {services.map((s, i) => (
              <tr
                key={s.area}
                className={`border-t border-slate-200 transition-colors hover:bg-brand-100/60 ${
                  i % 2 === 1 ? "bg-brand-50" : "bg-white"
                }`}
              >
                <th scope="row" className="border-r border-slate-200 px-6 py-4 text-left text-[15px] font-semibold text-brand-900 lg:px-8">
                  {s.area}
                </th>
                <td className="px-6 py-4 text-[15px] text-slate-700 lg:px-8">{s.delivers}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Phones */}
      <ul className="space-y-3 md:hidden" aria-label="Integration service areas">
        {services.map((s) => {
          const Icon = icons[s.icon];
          return (
            <li key={s.area} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center gap-3 bg-brand-900 px-4 py-3 text-white">
                <Icon className="h-5 w-5 shrink-0 text-brand-300" strokeWidth={1.8} />
                <p className="text-sm font-bold">{s.area}</p>
              </div>
              <div className="px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-600">{colB}</p>
                <p className="mt-1 text-sm text-slate-700">{s.delivers}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default function EnterpriseIntegrations({ onContact }) {
  useEffect(() => {
    const prev = document.title;
    document.title = "Enterprise HR Technology Solutions | Techlinx";
    return () => {
      document.title = prev;
    };
  }, []);
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 px-4 pb-20 pt-14 text-white sm:px-6 lg:px-8 lg:pb-28 lg:pt-20">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-brand-300/10 blur-3xl" />
        <div className={`relative ${container}`}>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-brand-200">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/#solutions" className="hover:text-white">Solutions</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white">Enterprise Integrations</span>
          </nav>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-1 max-w-5xl">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-brand-200 sm:text-xs">
                {hero.eyebrow}
              </p>
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
                {hero.title}
              </h1>
              <p className="mt-6 max-w-4xl text-base leading-relaxed text-brand-50 sm:text-lg">{hero.text}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button onClick={onContact} className="btn-primary">
                  Talk to an Integration Expert <ArrowRight className="h-4 w-4" />
                </button>
                <a href="#services" className="btn-outline">View What We Deliver</a>
              </div>
            </div>

            <div className="relative hidden mx-auto w-full max-w-lg">
              <img
                src="/images/solutions/integrationsImg.svg"
                alt="Illustration of systems connected through a central integration hub"
                className="aspect-[4/3] w-full rounded-3xl border border-white/20 object-cover shadow-float"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Positioning */}
      <section className={section}>
        <div className={container}>
          <SectionHeading eyebrow={positioning.eyebrow} title={positioning.title} text={positioning.text} />
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-7">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                <Plug className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <h3 className="mt-5 text-xl font-bold text-brand-900">{positioning.standard.title}</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                {positioning.standard.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" strokeWidth={3} /> {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-brand-900 via-brand-700 to-brand-600 p-7 text-white shadow-float">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-white">
                <Code className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <h3 className="mt-5 text-xl font-bold">{positioning.beyond.title}</h3>
              <ul className="mt-4 space-y-3 text-sm text-brand-50">
                {positioning.beyond.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" strokeWidth={3} /> {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Service table */}
      <section id="services" className={`${section} scroll-mt-16 bg-gradient-to-b from-brand-50 to-white`}>
        <div className={container}>
          <SectionHeading
            eyebrow="What We Deliver"
            title="Integration services, from connector to operations"
            text="Six service areas that cover standard configuration, custom engineering and everything in between."
          />
          <div className="mx-auto mt-12 max-w-5xl">
            <ServiceTable />
          </div>
        </div>
      </section>

      {/* Lifecycle */}
      <section className={section}>
        <div className={container}>
          <SectionHeading
            eyebrow="How We Work"
            title="From first workshop to live monitoring"
            text="A repeatable path that keeps scope clear and quality visible."
          />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {lifecycle.map((s) => (
              <li key={s.step} className="rounded-xl bg-gradient-to-br from-brand-900 to-brand-700 p-6 text-white">
                <span className="text-4xl font-extrabold text-brand-300/60">{s.step}</span>
                <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-100">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Ecosystem */}
      <section className={`${section} bg-gradient-to-b from-brand-50 to-white`}>
        <div className={container}>
          <SectionHeading
            eyebrow="Your Ecosystem"
            title="Every system your hiring depends on, connected"
            text="Typical system categories we integrate with your talent acquisition platform."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ecosystem.map(({ icon, title, text }) => {
              const Icon = icons[icon];
              return (
                <div key={title} className="rounded-xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-card">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                    <Icon className="h-6 w-6" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-brand-900">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Scenarios */}
      <section className={section}>
        <div className={container}>
          <SectionHeading eyebrow="When to Call Us" title="Signs you need integration specialists" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {scenarios.map((s) => (
              <div key={s.title} className="flex gap-4 rounded-xl border border-slate-200 bg-white p-6">
                <span className="mt-1 h-3 w-3 shrink-0 rounded-full bg-brand-500" />
                <div>
                  <h3 className="font-bold text-brand-900">{s.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <button onClick={onContact} className="btn-solid">
              Discuss Your Integration Needs <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* <CTA onContact={onContact} /> */}
    </>
  );
}
