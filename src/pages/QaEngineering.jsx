import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bug,
  Check,
  CheckCircle2,
  ChevronRight,
  Cog,
  Globe,
  ListChecks,
  Repeat,
  Rocket,
  ShieldCheck,
  Webhook,
  Wrench,
} from "lucide-react";
import CTA from "../components/CTA.jsx";
import {
  automation,
  capabilities,
  defects,
  hero,
  offer,
  scenarios,
  tableHeaders,
  testTypes,
} from "../data/qa.js";

const icons = {
  api: Webhook,
  list: ListChecks,
  bug: Bug,
  rocket: Rocket,
  repeat: Repeat,
  check: CheckCircle2,
  cog: Cog,
  globe: Globe,
  wrench: Wrench,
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

/* Responsive table: real <table> from md up, stacked cards on phones */
function TestTypeTable() {
  const [colA, colB, colC] = tableHeaders;
  return (
    <>
      <div className="hidden overflow-hidden rounded-xl border border-slate-200 shadow-card md:block">
        <table className="w-full table-fixed border-collapse text-left">
          <caption className="sr-only">Test types, their purpose and typical coverage</caption>
          <thead>
            <tr className="bg-brand-900 text-white">
              <th scope="col" className="w-[24%] border-r border-white/25 px-6 py-4 text-sm font-bold uppercase tracking-wide">{colA}</th>
              <th scope="col" className="w-[34%] border-r border-white/25 px-6 py-4 text-sm font-bold uppercase tracking-wide">{colB}</th>
              <th scope="col" className="px-6 py-4 text-sm font-bold uppercase tracking-wide">{colC}</th>
            </tr>
          </thead>
          <tbody>
            {testTypes.map((t, i) => (
              <tr
                key={t.type}
                className={`border-t border-slate-200 transition-colors hover:bg-brand-100/60 ${i % 2 === 1 ? "bg-brand-50" : "bg-white"}`}
              >
                <th scope="row" className="border-r border-slate-200 px-6 py-4 text-left text-[15px] font-semibold text-brand-900">{t.type}</th>
                <td className="border-r border-slate-200 px-6 py-4 text-[15px] text-slate-700">{t.purpose}</td>
                <td className="px-6 py-4 text-[15px] text-slate-700">{t.coverage}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="space-y-3 md:hidden" aria-label="Test types">
        {testTypes.map((t) => {
          const Icon = icons[t.icon];
          return (
            <li key={t.type} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center gap-3 bg-brand-900 px-4 py-3 text-white">
                <Icon className="h-5 w-5 shrink-0 text-brand-300" strokeWidth={1.8} />
                <p className="text-sm font-bold">{t.type}</p>
              </div>
              <dl className="divide-y divide-slate-100 text-sm">
                <div className="px-4 py-3">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-brand-600">{colB}</dt>
                  <dd className="mt-1 text-slate-700">{t.purpose}</dd>
                </div>
                <div className="px-4 py-3">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-brand-600">{colC}</dt>
                  <dd className="mt-1 text-slate-700">{t.coverage}</dd>
                </div>
              </dl>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default function QaEngineering({ onContact }) {
  useEffect(() => {
    const prev = document.title;
    document.title = "QA Engineering | Techlinx";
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
            <span className="text-white">QA &amp; Engineering</span>
          </nav>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-1 max-w-5xl">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-brand-200 sm:text-xs">{hero.eyebrow}</p>
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">{hero.title}</h1>
              <p className="mt-6 max-w-4xl text-base leading-relaxed text-brand-50 sm:text-lg">{hero.text}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button onClick={onContact} className="btn-primary">
                  Talk to a QA Expert <ArrowRight className="h-4 w-4" />
                </button>
                <a href="#release-assurance" className="btn-outline">See Release Assurance</a>
              </div>
            </div>
            <div className="relative mx-auto hidden w-full max-w-lg">
              <img
                src="/images/solutions/qa.svg"
                alt="Illustration of a test checklist with passed checks and a shield"
                className="aspect-[4/3] w-full rounded-3xl border border-white/20 object-cover shadow-float"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className={section}>
        <div className={container}>
          <SectionHeading eyebrow={capabilities.eyebrow} title={capabilities.title} text={capabilities.text} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.items.map(({ icon, title, text, points }) => {
              const Icon = icons[icon];
              return (
                <div key={title} className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-card">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                    <Icon className="h-6 w-6" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-5 text-lg font-bold leading-snug text-brand-900">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
                  <ul className="mt-4 space-y-2 text-sm text-slate-700">
                    {points.map((p) => (
                      <li key={p} className="flex gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" strokeWidth={3} /> {p}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Packaged offer */}
      <section id="release-assurance" className="scroll-mt-16 px-4 sm:px-6 lg:px-8">
        <div className={`${container} relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 p-6 text-white shadow-float sm:p-10 lg:p-14`}>
          <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-brand-400/20 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-widest">
                <ShieldCheck className="h-4 w-4" /> {offer.badge}
              </span>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{offer.title}</h2>
              <p className="mt-4 text-lg text-brand-100">{offer.text}</p>

              <h3 className="mt-8 text-sm font-bold uppercase tracking-wider text-brand-200">{offer.includesTitle}</h3>
              <ul className="mt-4 space-y-3">
                {offer.includes.map((p) => (
                  <li key={p} className="flex gap-3 text-sm text-brand-50">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-brand-700">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <button onClick={onContact} className="btn-primary mt-8">
                {offer.cta} <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-2xl bg-white/10 p-6 backdrop-blur sm:p-8">
              <h3 className="text-sm font-bold uppercase tracking-wider text-brand-200">{offer.flowTitle}</h3>
              <ol className="relative mt-6 space-y-6">
                <div className="absolute bottom-3 left-[15px] top-3 w-0.5 bg-white/25" />
                {offer.flow.map((s, i) => (
                  <li key={s.title} className="relative flex gap-4">
                    <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-brand-800">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-bold">{s.title}</p>
                      <p className="text-sm text-brand-100">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-6 border-t border-white/20 pt-4 text-xs leading-relaxed text-brand-200">{offer.note}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Test types table */}
      <section id="testing" className={`${section} scroll-mt-16`}>
        <div className={container}>
          <SectionHeading
            eyebrow="Testing Coverage"
            title="What we test, and why"
            text="Six test types that together cover the platform, the integrations and the release itself."
          />
          <div className="mx-auto mt-12 max-w-5xl">
            <TestTypeTable />
          </div>
        </div>
      </section>

      {/* Defect lifecycle */}
      <section className={`${section} bg-gradient-to-b from-brand-50 to-white`}>
        <div className={container}>
          <SectionHeading eyebrow={defects.eyebrow} title={defects.title} text={defects.text} />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {defects.stages.map((s, i) => (
              <li key={s.title} className="relative rounded-xl border border-slate-200 bg-white p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-700 text-sm font-bold text-white">{i + 1}</span>
                <h3 className="mt-4 font-bold text-brand-900">{s.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{s.text}</p>
                {i < defects.stages.length - 1 && (
                  <ChevronRight className="absolute -right-3.5 top-1/2 z-10 hidden h-7 w-7 -translate-y-1/2 rounded-full bg-white p-1 text-brand-500 shadow lg:block" />
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Automation approach */}
      <section className={section}>
        <div className={container}>
          <SectionHeading eyebrow={automation.eyebrow} title={automation.title} text={automation.text} />
          <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-2">
            <div className="rounded-2xl bg-gradient-to-br from-brand-900 via-brand-700 to-brand-600 p-7 text-white">
              <Cog className="h-8 w-8 text-brand-200" strokeWidth={1.5} />
              <h3 className="mt-4 text-xl font-bold">{automation.good.title}</h3>
              <ul className="mt-4 space-y-3 text-sm text-brand-50">
                {automation.good.points.map((p) => (
                  <li key={p} className="flex gap-3"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" strokeWidth={3} /> {p}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-7">
              <ListChecks className="h-8 w-8 text-brand-600" strokeWidth={1.5} />
              <h3 className="mt-4 text-xl font-bold text-brand-900">{automation.manual.title}</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-700">
                {automation.manual.points.map((p) => (
                  <li key={p} className="flex gap-3"><Check className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" strokeWidth={3} /> {p}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Scenarios */}
      <section className={`${section} bg-gradient-to-b from-brand-50 to-white`}>
        <div className={container}>
          <SectionHeading eyebrow="When to Engage Us" title="Moments when quality matters most" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {scenarios.map(({ icon, title, text }) => {
              const Icon = icons[icon];
              return (
                <div key={title} className="rounded-xl border border-slate-200 bg-white p-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                    <Icon className="h-6 w-6" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-5 font-bold text-brand-900">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-10 text-center">
            <button onClick={onContact} className="btn-solid">
              Discuss Your Next Release <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* <CTA onContact={onContact} /> */}
    </>
  );
}
