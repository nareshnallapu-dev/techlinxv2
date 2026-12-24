import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown, ArrowRight, BookOpen, Check, ClipboardCheck, Handshake, Headset, Plug,
  RefreshCw, Rocket, Settings, Sparkles, Target, TrendingUp, Users,
} from "lucide-react";
import {
  capabilities, closing, hero, models, partnership, phenom, process, why,
} from "../data/managedServices.js";

const icons = {
  target: Target, sparkles: Sparkles, settings: Settings, support: Headset, trend: TrendingUp,
  release: Rocket, integration: Plug, quality: ClipboardCheck, users: Users, handshake: Handshake,
  book: BookOpen, refresh: RefreshCw,
};

const section = "px-4 py-16 sm:px-6 sm:py-20 lg:px-8";
const container = "mx-auto max-w-7xl";

function Heading({ eyebrow, title, text }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{title}</h2>
      {text && <p className="mt-3 text-slate-600">{text}</p>}
    </div>
  );
}

export default function ManagedServices({ onContact }) {
  useEffect(() => {
    const prev = document.title;
    document.title = "Collaborative HR Technology Services | Techlinx";
    return () => {
      document.title = prev;
    };
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 px-4 pb-20 pt-14 text-white sm:px-6 lg:px-8 lg:pb-28 lg:pt-20">
        <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full border border-white/10 shadow-[0_0_0_42px_rgba(255,255,255,0.025),0_0_0_88px_rgba(255,255,255,0.02)]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full border border-white/10 shadow-[0_0_0_42px_rgba(255,255,255,0.025),0_0_0_88px_rgba(255,255,255,0.02)]" />
        <div className={`${container} relative grid items-center gap-12 lg:grid-cols-1 lg:gap-16`}>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-brand-200 sm:text-xs">{hero.eyebrow}</p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">{hero.title}
              <span className="block text-brand-300">{hero.titleAccent}</span>
            </h1>
            <p className="mt-6 max-w-4xl text-base leading-relaxed text-brand-50 sm:text-lg">{hero.text}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <button onClick={onContact} className="btn-primary">
                {hero.primary} <ArrowRight className="h-4 w-4" />
              </button>
              <a href="#partnership" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-100 transition hover:text-white">
                {hero.secondary} <ArrowDown className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Your team + Techlinx */}
          {/* <div className="relative mx-auto grid w-full max-w-xl grid-cols-2 items-center gap-3 sm:gap-4" aria-label="Customer team and Techlinx specialists working together">
            {hero.cards.map((c, i) => {
              const Icon = icons[c.icon];
              return (
                <div
                  key={c.title}
                  className={`rounded-2xl border border-white/20 bg-white/10 p-5 text-center backdrop-blur-sm sm:p-6 ${i === 1 ? "mt-14" : ""}`}
                >
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white text-brand-700">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-4 font-bold">{c.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-brand-100 sm:text-sm">{c.text}</p>
                </div>
              );
            })}
            <span className="absolute left-1/2 top-[45%] z-10 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand-500 text-2xl font-light text-white shadow-float ring-4 ring-brand-900/40">
              +
            </span>
          </div> */}
        </div>
      </section>

      {/* Partnership */}
      <section id="partnership" className={`${section} scroll-mt-16`}>
        <div className={`${container} grid items-center gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16`}>
          <div>
            <span className="eyebrow">{partnership.eyebrow}</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{partnership.title}</h2>
            <p className="mt-4 leading-relaxed text-slate-600">{partnership.text}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {partnership.principles.map((p) => (
              <div key={p.title} className="rounded-xl border border-slate-200 border-l-4 border-l-brand-500 bg-white p-5 shadow-card">
                <h3 className="font-bold text-brand-900">{p.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className={`${section} scroll-mt-16 bg-slate-50`}>
        <div className={container}>
          <Heading {...capabilities} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.items.map((c) => {
              const Icon = icons[c.icon];
              return (
                <article key={c.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-float">
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand-50 text-brand-700">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-ink">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Phenom admin */}
      <section id="phenom-admin" className="relative scroll-mt-16 overflow-hidden bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8">
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-72 -right-36 h-[26rem] w-[26rem] rounded-full border border-white/15 shadow-[0_0_0_40px_rgba(255,255,255,0.035),0_0_0_80px_rgba(255,255,255,0.025)]" />
        <div className={`${container} relative grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-16`}>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-brand-200 sm:text-xs">{phenom.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{phenom.title}</h2>
            <p className="mt-4 leading-relaxed text-brand-100">{phenom.text}</p>
            <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {phenom.points.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-sm text-brand-50">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" /> {p}
                </li>
              ))}
            </ul>
            <Link to={phenom.href} className="btn-primary mt-8">
              {phenom.cta} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm sm:p-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-200">{phenom.panel.label}</p>
            <h3 className="mt-3 text-xl font-bold leading-snug sm:text-2xl">{phenom.panel.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-brand-100">{phenom.panel.text}</p>
          </div>
        </div>
      </section>

      {/* Engagement models */}
      <section className={section}>
        <div className={container}>
          <Heading {...models} />
          <div className="grid gap-5 md:grid-cols-3">
            {models.items.map((m, i) => (
              <article key={m.title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-card">
                <p className="text-xs font-bold uppercase tracking-widest text-brand-400">
                  0{i + 1} / {m.tag}
                </p>
                <h3 className="mt-3 text-xl font-bold text-ink">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{m.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className={`${section} bg-slate-50`}>
        <div className={container}>
          <Heading {...process} />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {process.steps.map((s, i) => (
              <li key={s.title} className="rounded-xl border-t-4 border-brand-300 bg-white p-5 shadow-card">
                <span className="text-sm font-bold text-brand-600">0{i + 1}</span>
                <h3 className="mt-3 font-bold text-ink">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why Techlinx */}
      <section className={section}>
        <div className={container}>
          <Heading {...why} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {why.items.map((w) => {
              const Icon = icons[w.icon];
              return (
                <div key={w.title} className="rounded-xl border border-slate-200 bg-white p-6 text-center shadow-card">
                  <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-brand-50 text-brand-700">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-bold text-brand-900">{w.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{w.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="relative overflow-hidden rounded-t-[2.5rem] bg-gradient-to-br from-brand-900 via-brand-700 to-brand-600 px-4 py-16 text-center text-white sm:px-6">
        <div aria-hidden="true" className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-brand-400/20 blur-3xl" />
        <div className="relative mx-auto max-w-3xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-brand-200 sm:text-xs">{closing.eyebrow}</p>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">{closing.title}</h2>
          <p className="mt-3 text-brand-100">{closing.text}</p>
          <button onClick={onContact} className="btn-primary mt-8">
            {closing.cta} <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </>
  );
}
