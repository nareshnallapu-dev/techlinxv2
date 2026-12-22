import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  BellRing,
  Check,
  CheckCircle2,
  ChevronRight,
  Eye,
  FileText,
  GraduationCap,
  RefreshCw,
  ScrollText,
  SlidersHorizontal,
  Sparkles,
  Target,
  TrendingUp,
  UserCheck,
  Workflow,
} from "lucide-react";
import CTA from "../components/CTA.jsx";
import {
  automation,
  hero,
  phenomAI,
  principles,
  process,
  tracks,
} from "../data/automation.js";

const icons = {
  sparkles: Sparkles,
  workflow: Workflow,
  sliders: SlidersHorizontal,
  grad: GraduationCap,
  trend: TrendingUp,
  sync: RefreshCw,
  file: FileText,
  bell: Bell,
  check: CheckCircle2,
  alert: AlertTriangle,
  siren: BellRing,
  user: UserCheck,
  scroll: ScrollText,
  scope: Eye,
  measure: Target,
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

export default function AiAutomation({ onContact }) {
  useEffect(() => {
    const prev = document.title;
    document.title = "AI & Automation | Techlinx";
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
            <span className="text-white">AI &amp; Automation</span>
          </nav>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-brand-200 sm:text-xs">
                {hero.eyebrow}
              </p>
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
                {hero.title}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-brand-50 sm:text-lg">{hero.text}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button onClick={onContact} className="btn-primary">
                  Talk to an Automation Expert <ArrowRight className="h-4 w-4" />
                </button>
                <a href="#automation" className="btn-outline">See Practical Examples</a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-lg">
              <img
                src="/images/solutions/ai-automation.svg"
                alt="Illustration of an automated workflow with connected steps and a conversation panel"
                className="aspect-[4/3] w-full rounded-3xl border border-white/20 object-cover shadow-float"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Two tracks */}
      <section className={section}>
        <div className={container}>
          <SectionHeading eyebrow={tracks.eyebrow} title={tracks.title} text={tracks.text} />
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {tracks.items.map((t) => {
              const Icon = icons[t.icon];
              return (
                <article
                  key={t.tag}
                  className={`flex flex-col rounded-2xl p-7 sm:p-8 ${
                    t.dark
                      ? "bg-gradient-to-br from-brand-900 via-brand-700 to-brand-600 text-white shadow-float"
                      : "border border-slate-200 bg-white shadow-card"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold tracking-widest ${
                        t.dark ? "bg-white/15 text-white" : "bg-brand-100 text-brand-700"
                      }`}
                    >
                      {t.tag}
                    </span>
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                        t.dark ? "bg-white/15 text-white" : "bg-brand-100 text-brand-700"
                      }`}
                    >
                      <Icon className="h-6 w-6" strokeWidth={1.6} />
                    </span>
                  </div>
                  <h3 className={`mt-5 text-2xl font-extrabold leading-tight ${t.dark ? "" : "text-brand-900"}`}>
                    {t.title}
                  </h3>
                  <p className={`mt-3 ${t.dark ? "text-brand-100" : "text-slate-600"}`}>{t.text}</p>

                  <div className={`mt-5 rounded-xl p-4 text-sm ${t.dark ? "bg-white/10" : "bg-brand-50"}`}>
                    <p className={`text-[11px] font-bold uppercase tracking-wider ${t.dark ? "text-brand-200" : "text-brand-600"}`}>
                      Best when
                    </p>
                    <p className={`mt-1 ${t.dark ? "text-brand-50" : "text-slate-700"}`}>{t.bestWhen}</p>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm">
                    {t.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <Check className={`mt-0.5 h-4 w-4 shrink-0 ${t.dark ? "text-brand-300" : "text-brand-600"}`} strokeWidth={3} />
                        <span className={t.dark ? "text-brand-50" : "text-slate-700"}>{p}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Track 1 detail */}
      <section id="phenom-ai" className={`${section} scroll-mt-16 bg-gradient-to-b from-brand-50 to-white`}>
        <div className={container}>
          <SectionHeading eyebrow={phenomAI.eyebrow} title={phenomAI.title} text={phenomAI.text} />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {phenomAI.stages.map((s, i) => {
              const Icon = icons[s.icon];
              return (
                <div key={s.title} className="relative rounded-xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-card">
                  <span className="absolute right-4 top-2 text-6xl font-extrabold text-brand-100">0{i + 1}</span>
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                    <Icon className="h-6 w-6" strokeWidth={1.6} />
                  </span>
                  <h3 className="relative mt-5 text-xl font-bold text-brand-900">{s.title}</h3>
                  <ul className="relative mt-4 space-y-3 text-sm text-slate-600">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-3">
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

      {/* Track 2 examples */}
      <section id="automation" className={`${section} scroll-mt-16`}>
        <div className={container}>
          <SectionHeading eyebrow={automation.eyebrow} title={automation.title} text={automation.text} />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {automation.examples.map((e) => {
              const Icon = icons[e.icon];
              return (
                <article key={e.title} className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-card">
                  <header className="flex items-center gap-3 bg-brand-900 px-5 py-4 text-white">
                    <Icon className="h-5 w-5 shrink-0 text-brand-300" strokeWidth={1.8} />
                    <h3 className="font-bold leading-snug">{e.title}</h3>
                  </header>
                  <dl className="flex-1 divide-y divide-slate-100 text-sm">
                    {[
                      ["Trigger", e.trigger, "text-brand-600"],
                      ["Action", e.action, "text-brand-600"],
                      ["Safeguard", e.safeguard, "text-emerald-600"],
                    ].map(([label, text, color]) => (
                      <div key={label} className="px-5 py-3">
                        <dt className={`text-[11px] font-bold uppercase tracking-wider ${color}`}>{label}</dt>
                        <dd className="mt-1 text-slate-700">{text}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className={`${section} bg-gradient-to-b from-brand-50 to-white`}>
        <div className={container}>
          <SectionHeading
            eyebrow="How We Work"
            title="From use case to operation"
            text="The same disciplined path for both tracks."
          />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {process.map((s) => (
              <li key={s.step} className="rounded-xl bg-gradient-to-br from-brand-900 to-brand-700 p-6 text-white">
                <span className="text-4xl font-extrabold text-brand-300/60">{s.step}</span>
                <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-100">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Principles */}
      <section className={section}>
        <div className={container}>
          <SectionHeading eyebrow="Our Principles" title="Automation you can understand and trust" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map(({ icon, title, text }) => {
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
              Discuss Your Use Case <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* <CTA onContact={onContact} /> */}
    </>
  );
}
