import { useEffect } from "react";
import {
  ArrowRight, BookOpen, Box, Check, Clock, Lightbulb, Link2, Megaphone, PenSquare,
  Share2, TrendingDown, UserCog, Users, Zap,
} from "lucide-react";
import CTA from "../components/CTA.jsx";
import {
  challenges, comparison, governance, healthReview, hero, portfolio, stats, tiers,
} from "../data/adminServices.js";

const icons = {
  bulb: Lightbulb, megaphone: Megaphone, users: Users, clock: Clock, link: Link2, trend: TrendingDown,
  edit: PenSquare, bolt: Zap, share: Share2, box: Box, book: BookOpen, user: UserCog,
};

const section = "px-4 py-16 sm:px-6 sm:py-20 lg:px-8";
const container = "mx-auto max-w-7xl";

function Heading({ eyebrow, title, text }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{title}</h2>
      {text && <p className="mt-3 text-slate-600">{text}</p>}
    </div>
  );
}

function Ticks({ items, light = false }) {
  return (
    <ul className="space-y-2.5">
      {items.map((p) => (
        <li key={p} className="flex items-start gap-2.5 text-sm leading-relaxed">
          <Check className={`mt-0.5 h-4 w-4 shrink-0 ${light ? "text-brand-300" : "text-brand-600"}`} />
          <span className={light ? "text-brand-50" : "text-slate-600"}>{p}</span>
        </li>
      ))}
    </ul>
  );
}

export default function AdminServices({ onContact }) {
  useEffect(() => {
    const prev = document.title;
    document.title = "Phenom Admin Services | Techlinx";
    return () => {
      document.title = prev;
    };
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 px-4 pb-16 pt-14 text-center text-white sm:px-6 lg:px-8 lg:pb-24 lg:pt-20">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-400/20 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-brand-300/10 blur-3xl" />
        <div className="relative mx-auto max-w-4xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-brand-200 sm:text-xs">{hero.eyebrow}</p>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">{hero.title}</h1>
          <p className="mx-auto mt-5 max-w-3xl text-lg font-semibold text-brand-100 sm:text-xl">{hero.tagline}</p>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-brand-50">{hero.text}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button onClick={onContact} className="btn-primary">
              {healthReview.cta} <ArrowRight className="h-4 w-4" />
            </button>
            <a href="#tiers" className="btn-outline">View service tiers</a>
          </div>
        </div>
      </section>

      {/* Stats + governance */}
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className={container}>
          <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col rounded-2xl border border-brand-100 bg-gradient-to-br from-brand-50 to-white p-5 text-center shadow-card sm:p-6">
                <dt className="order-2 mt-1 text-xs text-slate-500 sm:text-sm">{s.label}</dt>
                <dd className="text-2xl font-extrabold text-brand-700 sm:text-4xl">{s.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 rounded-xl border-l-4 border-brand-600 bg-brand-50 px-5 py-4 text-center text-base font-semibold text-brand-900 sm:text-lg">
            {governance}
          </p>
        </div>
      </section>

      {/* Why admin services */}
      <section className={`${section} bg-slate-50`}>
        <div className={container}>
          <Heading eyebrow={challenges.eyebrow} title={challenges.title} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {challenges.items.map((c) => {
              const Icon = icons[c.icon];
              return (
                <article key={c.title} className="flex gap-4 rounded-xl border border-slate-200 border-l-4 border-l-brand-500 bg-white p-5 shadow-card">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-bold text-ink">{c.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{c.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className={section}>
        <div className={container}>
          <Heading eyebrow={portfolio.eyebrow} title={portfolio.title} />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {portfolio.items.map((p) => {
              const Icon = icons[p.icon];
              return (
                <article key={p.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-float">
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand-700 text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-lg font-bold text-ink">{p.title}</h3>
                  </div>
                  <div className="mt-5"><Ticks items={p.points} /></div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className={`${section} bg-slate-50`}>
        <div className={container}>
          <Heading eyebrow={comparison.eyebrow} title={comparison.title} />

          {/* Table: tablet and up */}
          <div className="mt-12 hidden overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card md:block">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-brand-900 text-white">
                  {comparison.columns.map((c) => (
                    <th key={c} scope="col" className="px-6 py-3.5 font-semibold">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {comparison.rows.map(([dim, reg, ours]) => (
                  <tr key={dim}>
                    <th scope="row" className="px-6 py-4 font-medium text-ink">{dim}</th>
                    <td className="px-6 py-4 text-slate-600">{reg}</td>
                    <td className="px-6 py-4 font-semibold text-brand-700">{ours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Cards: phones */}
          <div className="mt-10 space-y-4 md:hidden">
            {comparison.rows.map(([dim, reg, ours]) => (
              <div key={dim} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card">
                <h3 className="bg-brand-900 px-4 py-2.5 text-sm font-semibold text-white">{dim}</h3>
                <dl className="divide-y divide-slate-100 text-sm">
                  <div className="flex justify-between gap-4 px-4 py-3">
                    <dt className="text-slate-500">{comparison.columns[1]}</dt>
                    <dd className="text-right text-slate-600">{reg}</dd>
                  </div>
                  <div className="flex justify-between gap-4 bg-brand-50/60 px-4 py-3">
                    <dt className="text-slate-500">{comparison.columns[2]}</dt>
                    <dd className="text-right font-semibold text-brand-700">{ours}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section id="tiers" className={`${section} scroll-mt-16`}>
        <div className={container}>
          <Heading eyebrow={tiers.eyebrow} title={tiers.title} text={tiers.text} />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {tiers.items.map((t) => (
              <article
                key={t.name}
                className={`relative flex flex-col rounded-2xl border p-6 ${
                  t.popular
                    ? "border-brand-500 bg-gradient-to-b from-brand-50 to-white shadow-float ring-1 ring-brand-500"
                    : "border-slate-200 bg-white shadow-card"
                }`}
              >
                {t.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-700 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    Most popular
                  </span>
                )}
                <h3 className="text-xl font-extrabold text-ink">{t.name}</h3>
                <p className="mt-1.5 text-sm text-slate-500">{t.desc}</p>
                <div className="mt-5 flex-1"><Ticks items={t.points} /></div>
                <button
                  onClick={onContact}
                  className={`mt-6 inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition ${
                    t.popular ? "bg-brand-700 text-white hover:bg-brand-800" : "border border-brand-300 text-brand-800 hover:bg-brand-50"
                  }`}
                >
                  Enquire <ArrowRight className="h-4 w-4" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Platform health review */}
      <section className="bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800 px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8">
        <div className={container}>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{healthReview.title}</h2>
            <p className="mt-3 text-brand-100">{healthReview.text}</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {healthReview.steps.map((s) => (
              <article key={s.title} className="rounded-xl border border-white/15 border-l-4 border-l-brand-400 bg-white/5 p-6 backdrop-blur-sm">
                <h3 className="text-lg font-bold">{s.title}</h3>
                <div className="mt-4"><Ticks items={s.points} light /></div>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <button onClick={onContact} className="btn-primary">
              {healthReview.cta} <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* <CTA onContact={onContact} /> */}
    </>
  );
}
