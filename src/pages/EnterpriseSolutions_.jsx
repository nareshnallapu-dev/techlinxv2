import { useEffect } from "react";
import {
  ArrowRight, ClipboardCheck, Handshake, HeartHandshake, LayoutTemplate, Plug, Plus,
  Search, Settings, ShieldCheck, Target, TrendingUp,
} from "lucide-react";
import {
  approach, capabilities, closing, deliver, ecosystem, hero, outcomes, why,
} from "../data/implementation.js";

const icons = {
  search: Search, design: LayoutTemplate, config: Settings, plug: Plug, check: ClipboardCheck,
  trend: TrendingUp, target: Target, heart: HeartHandshake, plus: Plus, shield: ShieldCheck, hand: Handshake,
};

const section = "px-4 py-16 sm:px-6 sm:py-20 lg:px-8";
const container = "mx-auto max-w-7xl";

function Heading({ eyebrow, title, text, light = false }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      {light ? (
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-brand-200">{eyebrow}</p>
      ) : (
        <span className="eyebrow">{eyebrow}</span>
      )}
      <h2 className={`mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl ${light ? "text-white" : "text-ink"}`}>{title}</h2>
      {text && <p className={`mt-3 ${light ? "text-brand-100" : "text-slate-600"}`}>{text}</p>}
    </div>
  );
}

export default function Implementation({ onContact }) {
  useEffect(() => {
    const prev = document.title;
    document.title = "Implementation & Transformation | Techlinx";
    return () => {
      document.title = prev;
    };
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 px-4 pb-20 pt-14 text-white sm:px-6 lg:px-8 lg:pb-28 lg:pt-20">
        <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full border border-white/10 shadow-[0_0_0_42px_rgba(255,255,255,0.025),0_0_0_88px_rgba(255,255,255,0.02)]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full bg-brand-400/20 blur-3xl" />
        <div className={`${container} relative grid items-center gap-12 max-w-7xl lg:grid-cols-1 lg:gap-16`}>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-brand-200 sm:text-xs">{hero.eyebrow}</p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.4rem]">{hero.title}
              <span className="block text-brand-300">{hero.titleAccent}</span>
            </h1>
            <p className="mt-6 max-w-4xl text-base leading-relaxed text-brand-50 sm:text-lg">{hero.text}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button onClick={onContact} className="btn-primary">
                {hero.primary} <ArrowRight className="h-4 w-4" />
              </button>
              <a href="#capabilities" className="btn-outline">{hero.secondary}</a>
            </div>
          </div>

          {/* Delivery-journey panel (illustrative, no metrics) */}
          {/* <div className="relative mx-auto w-full max-w-lg" aria-hidden="true">
            <div className="rounded-3xl border border-white/20 bg-white/10 p-5 shadow-float backdrop-blur-sm sm:p-6">
              <div className="rounded-2xl bg-white p-5 text-ink">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3 text-[11px] font-bold tracking-wide text-brand-900">
                  <span>TECHLINX · TRANSFORMATION HUB</span>
                </div>
                <ol className="mt-4 space-y-2.5">
                  {approach.steps.map((s, i) => (
                    <li key={s.title} className="flex items-center gap-3">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-50 text-[11px] font-bold text-brand-700">0{i + 1}</span>
                      <span className="text-sm font-semibold text-brand-900">{s.title}</span>
                      <span className="h-1.5 flex-1 rounded-full bg-gradient-to-r from-brand-200 to-brand-50" style={{ maxWidth: `${40 + i * 10}%` }} />
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <div className="absolute -top-5 right-6 hidden items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-semibold text-brand-900 shadow-float sm:flex">
              <TrendingUp className="h-5 w-5 text-brand-600" /> {hero.chips[0]}
            </div>
            <div className="absolute -bottom-4 -right-3 hidden items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-semibold text-brand-900 shadow-float sm:flex">
              <ClipboardCheck className="h-5 w-5 text-brand-600" /> {hero.chips[1]}
            </div>
          </div> */}
        </div>
      </section>

      {/* What we deliver */}
      <section className={section}>
        <div className={`${container} grid items-center gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-16`}>
          <div className="relative mx-auto grid aspect-square w-full max-w-sm place-items-center overflow-hidden rounded-3xl bg-gradient-to-br from-brand-50 to-white p-8" aria-hidden="true">
            <div className="relative grid h-52 w-52 place-items-center rounded-full border border-dashed border-brand-300">
              <span className="absolute inset-6 rounded-full border border-brand-200" />
              <span className="absolute inset-12 rounded-full border border-brand-200" />
              <span className="relative z-10 grid h-20 w-20 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-900 text-2xl font-bold text-white shadow-float">TX</span>
              {deliver.nodes.map((n, i) => (
                <span
                  key={n}
                  className={`absolute rounded-lg border border-brand-100 bg-white px-2.5 py-1.5 text-[10px] font-semibold text-brand-800 shadow-card ${
                    ["-top-3 left-1/2 -translate-x-1/2", "right-[-2.2rem] top-1/2 -translate-y-1/2", "-bottom-3 left-1/2 -translate-x-1/2", "left-[-2.4rem] top-1/2 -translate-y-1/2"][i]
                  }`}
                >
                  {n}
                </span>
              ))}
            </div>
          </div>
          <div>
            <span className="eyebrow">{deliver.eyebrow}</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{deliver.title}</h2>
            <div className="mt-5 space-y-4 leading-relaxed text-slate-600">
              {deliver.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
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
                <article key={c.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-float">
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand-50 text-brand-700"><Icon className="h-5 w-5" /></span>
                  <h3 className="mt-4 text-lg font-bold text-ink">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ecosystem */}
      <section id="ecosystem" className={`${section} scroll-mt-16`}>
        <div className={container}>
          <Heading {...ecosystem} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ecosystem.items.map((e) => (
              <article key={e.title} className="rounded-xl border border-slate-200 border-l-4 border-l-brand-500 bg-white p-5 shadow-card">
                <h3 className="font-bold text-brand-900">{e.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{e.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section id="approach" className="scroll-mt-16 bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8">
        <div className={container}>
          <Heading {...approach} light />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {approach.steps.map((s, i) => (
              <li key={s.title} className="rounded-xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-xs font-bold text-brand-700">0{i + 1}</span>
                <h3 className="mt-4 font-bold">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-100">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why Techlinx */}
      <section id="why" className={`${section} scroll-mt-16`}>
        <div className={container}>
          <Heading {...why} />
          <div className="grid gap-5 md:grid-cols-2">
            {why.items.map((w) => {
              const Icon = icons[w.icon];
              return (
                <article key={w.title} className="flex gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-card">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700"><Icon className="h-5 w-5" /></span>
                  <div>
                    <h3 className="font-bold text-ink">{w.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{w.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Outcomes strip */}
      <section className="bg-brand-50 px-4 py-10 sm:px-6 lg:px-8">
        <div className={`${container} grid grid-cols-2 gap-6 text-center lg:grid-cols-4`}>
          {outcomes.map((o) => (
            <div key={o.title}>
              <strong className="block text-sm text-brand-900 sm:text-base">{o.title}</strong>
              <span className="text-xs text-slate-500 sm:text-sm">{o.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-700 to-brand-600 px-4 py-16 text-center text-white sm:px-6">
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
