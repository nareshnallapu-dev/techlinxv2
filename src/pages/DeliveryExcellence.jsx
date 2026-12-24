import { useEffect } from "react";
import { ArrowDown, ArrowRight, Check, ClipboardCheck, ClipboardList } from "lucide-react";
import { approach, closing, hero, pillars, testing, transparency, why } from "../data/delivery.js";

const icons = { gov: ClipboardList, quality: ClipboardCheck };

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

export default function DeliveryExcellence({ onContact }) {
  useEffect(() => {
    const prev = document.title;
    document.title = "Delivery Excellence & Quality Engineering | Techlinx";
    return () => {
      document.title = prev;
    };
  }, []);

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
              <a href="#capabilities" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-100 transition hover:text-white">
                {hero.secondary} <ArrowDown className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* <div className="mx-auto w-full max-w-xl rounded-3xl border border-white/20 bg-white/10 p-4 shadow-float backdrop-blur-sm sm:p-6">
            <div className="rounded-2xl bg-white p-5 text-ink">
              <div className="flex items-center justify-between gap-3">
                <strong className="text-xs text-brand-900 sm:text-sm">{hero.overviewTitle}</strong>
                <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-700">{hero.badge}</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {hero.overview.map((o, i) => (
                  <div key={o} className="rounded-xl border border-slate-200 p-4">
                    <b className="block text-2xl font-semibold text-brand-600">0{i + 1}</b>
                    <span className="text-xs text-slate-500">{o}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between gap-1.5 rounded-xl bg-brand-50 p-3">
                {hero.flow.map((f, i) => (
                  <span key={f} className="contents">
                    <span className="flex-1 rounded-md bg-white px-1 py-2 text-center text-[10px] font-semibold text-slate-600 sm:text-xs">{f}</span>
                    {i < hero.flow.length - 1 && <ArrowRight className="h-3.5 w-3.5 shrink-0 text-brand-300" />}
                  </span>
                ))}
              </div>
            </div>
          </div> */}
        </div>
      </section>

      {/* Core capabilities */}
      <section id="capabilities" className={`${section} scroll-mt-16`}>
        <div className={container}>
          <Heading {...pillars} />
          <div className="grid gap-6 md:grid-cols-2">
            {pillars.items.map((p) => {
              const Icon = icons[p.icon];
              return (
                <article key={p.title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-card">
                  <span className="grid h-12 w-12 place-items-center rounded-lg bg-brand-700 text-white"><Icon className="h-6 w-6" /></span>
                  <h3 className="mt-4 text-xl font-bold text-ink">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.text}</p>
                  <ul className="mt-5 space-y-2.5">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-600">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" /> {pt}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testing types */}
      <section className={`${section} bg-slate-50`}>
        <div className={container}>
          <Heading {...testing} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {testing.items.map((t) => (
              <div key={t.title} className="rounded-xl border border-slate-200 border-t-4 border-t-brand-400 bg-white p-5 shadow-card">
                <b className="block text-brand-900">{t.title}</b>
                <span className="mt-1.5 block text-sm leading-relaxed text-slate-600">{t.text}</span>
              </div>
            ))}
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

      {/* Transparency */}
      <section className={`${section} bg-slate-50`}>
        <div className={`${container} grid items-center gap-10 lg:grid-cols-2 lg:gap-14`}>
          <div>
            <span className="eyebrow">{transparency.eyebrow}</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{transparency.title}</h2>
            <p className="mt-4 leading-relaxed text-slate-600">{transparency.text}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {transparency.items.map((g) => (
              <div key={g.title} className="rounded-xl border border-slate-200 border-l-4 border-l-brand-500 bg-white p-4 shadow-card">
                <strong className="block text-sm text-brand-900">{g.title}</strong>
                <span className="mt-1 block text-xs text-slate-500">{g.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why */}
      <section className={section}>
        <div className={container}>
          <Heading {...why} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {why.items.map((w) => (
              <div key={w.title} className="rounded-xl border border-slate-200 bg-white p-6 text-center shadow-card">
                <strong className="block text-brand-900">{w.title}</strong>
                <span className="mt-1.5 block text-sm leading-relaxed text-slate-600">{w.text}</span>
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
