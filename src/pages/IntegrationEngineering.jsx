import { useEffect } from "react";
import { ArrowDown, ArrowRight, ArrowLeftRight, ClipboardCheck, LayoutGrid, Search, Target, TrendingUp } from "lucide-react";
import { approach, closing, connect, engineer, expertise, hero, why } from "../data/integrationEngineering.js";

const icons = { grid: LayoutGrid, target: Target, check: ClipboardCheck, search: Search, trend: TrendingUp, swap: ArrowLeftRight };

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

export default function IntegrationEngineering({ onContact }) {
  useEffect(() => {
    const prev = document.title;
    document.title = "Integration Engineering | Techlinx";
    return () => {
      document.title = prev;
    };
  }, []);

  const d = hero.diagram;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 px-4 pb-20 pt-14 text-white sm:px-6 lg:px-8 lg:pb-28 lg:pt-20">
        <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full border border-white/10 shadow-[0_0_0_42px_rgba(255,255,255,0.025),0_0_0_88px_rgba(255,255,255,0.02)]" />
        <div className={`${container} relative grid items-center gap-12 lg:grid-cols-1 lg:gap-14`}>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-brand-200 sm:text-xs">{hero.eyebrow}</p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.4rem]">{hero.title}
              <span className="block text-brand-300">{hero.titleAccent}</span>
            </h1>
            <p className="mt-6 max-w-4xl text-base leading-relaxed text-brand-50 sm:text-lg">{hero.text}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <button onClick={onContact} className="btn-primary">
                {hero.primary} <ArrowRight className="h-4 w-4" />
              </button>
              <a href="#expertise" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-100 transition hover:text-white">
                {hero.secondary} <ArrowDown className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Illustrative architecture */}
          {/* <div className="mx-auto w-full max-w-xl rounded-3xl border border-white/20 bg-white/10 p-4 shadow-float backdrop-blur-sm sm:p-6" role="img" aria-label="Illustrative HR technology integration architecture">
            <div className="rounded-2xl bg-white p-5 text-ink">
              <p className="text-center text-xs font-bold text-brand-900">{d.title}</p>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {d.systems.map((s) => (
                  <div key={s.label} className="rounded-lg border border-slate-200 bg-white px-2 py-3 text-center text-xs font-medium text-slate-600">
                    <span className="mx-auto mb-1.5 grid h-7 w-7 place-items-center rounded-md bg-brand-50 text-sm font-bold text-brand-700">{s.letter}</span>
                    {s.label}
                  </div>
                ))}
              </div>
              <div className="mx-auto my-1 flex h-6 w-px items-end bg-brand-300"><span className="-mb-0.5 -ml-[3.5px] h-2 w-2 rotate-45 border-b border-r border-brand-600" /></div>
              <div className="rounded-xl bg-gradient-to-r from-brand-800 to-brand-600 p-4 text-center text-white shadow-card">
                <strong className="block text-sm">{d.hubTitle}</strong>
                <span className="text-[11px] text-brand-100">{d.hubText}</span>
              </div>
              <p className="my-2 text-center text-[11px] text-slate-400">{d.flow}</p>
              <div className="grid grid-cols-3 gap-2">
                {d.targets.map((t) => (
                  <div key={t} className="rounded-lg border border-slate-200 px-1 py-2.5 text-center text-[11px] font-medium text-slate-600">{t}</div>
                ))}
              </div>
            </div>
          </div> */}
        </div>
      </section>

      {/* Expertise */}
      <section id="expertise" className={`${section} scroll-mt-16`}>
        <div className={container}>
          <Heading {...expertise} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {expertise.items.map((e) => {
              const Icon = icons[e.icon];
              return (
                <article key={e.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-float">
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand-50 text-brand-700"><Icon className="h-5 w-5" /></span>
                  <h3 className="mt-4 text-lg font-bold text-ink">{e.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{e.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* What we engineer + technologies */}
      <section className={`${section} bg-slate-50`}>
        <div className={container}>
          <Heading eyebrow={engineer.eyebrow} title={engineer.title} text={engineer.text} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {engineer.items.map((c) => (
              <div key={c.title} className="rounded-xl border-l-4 border-brand-300 bg-white p-5 shadow-card">
                <h3 className="font-bold text-brand-900">{c.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{c.text}</p>
              </div>
            ))}
          </div>
          <div className="mx-auto mt-14 max-w-3xl text-center">
            <h3 className="text-2xl font-bold text-ink">{engineer.techTitle}</h3>
            <p className="mt-2 text-sm text-slate-600">{engineer.techText}</p>
          </div>
          <ul className="mt-6 flex flex-wrap justify-center gap-2.5">
            {engineer.tech.map((t) => (
              <li key={t} className="rounded-full border border-brand-100 bg-white px-4 py-2 text-xs font-medium text-brand-800 shadow-card">{t}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Techlinx Connect vision */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8">
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-72 -right-36 h-[26rem] w-[26rem] rounded-full border border-white/15 shadow-[0_0_0_40px_rgba(255,255,255,0.035),0_0_0_80px_rgba(255,255,255,0.025)]" />
        <div className={`${container} relative grid items-center gap-10 lg:grid-cols-[1fr_.8fr] lg:gap-16`}>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-brand-200 sm:text-xs">{connect.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{connect.title}</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-brand-100">
              {connect.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
          <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm sm:p-8">
            {/* <span className="inline-block rounded-full border border-white/25 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-brand-100">
              {connect.note.status}
            </span> */}
            <h3 className="mt-4 text-lg font-bold">{connect.note.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-brand-100">{connect.note.text}</p>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section id="approach" className={`${section} scroll-mt-16`}>
        <div className={container}>
          <Heading {...approach} />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {approach.steps.map((s, i) => (
              <li key={s.title} className="rounded-xl border-t-4 border-brand-300 bg-white p-5 shadow-card">
                <span className="text-sm font-bold text-brand-600">0{i + 1}</span>
                <h3 className="mt-3 font-bold text-ink">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why */}
      <section className={`${section} bg-slate-50`}>
        <div className={container}>
          <Heading {...why} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {why.items.map((w) => (
              <div key={w.title} className="rounded-xl border border-slate-200 bg-white p-6 text-center shadow-card">
                <h3 className="font-bold text-brand-900">{w.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{w.text}</p>
              </div>
            ))}
          </div>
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
