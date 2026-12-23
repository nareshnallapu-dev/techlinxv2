import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ChevronRight, Code2, Handshake } from "lucide-react";
import {
  approach, closing, expertise, hero, journey, purpose, started, values,
} from "../data/about-us.js";

const icons = { handshake: Handshake, code: Code2, check: Check };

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

function StoryPanel({ children }) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100/60 p-6 sm:p-8">
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -right-20 h-52 w-52 rounded-full border border-brand-200" />
      <div className="relative space-y-5">{children}</div>
    </div>
  );
}

export default function About({ onContact }) {
  useEffect(() => {
    const prev = document.title;
    document.title = "About Techlinx | Bridging Innovation";
    return () => {
      document.title = prev;
    };
  }, []);

  const o = hero.orbit;
  const pos = ["left-1/2 top-2 -translate-x-1/2", "right-0 top-1/2 -translate-y-1/2", "bottom-2 left-1/2 -translate-x-1/2", "left-0 top-1/2 -translate-y-1/2"];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 px-4 pb-20 pt-14 text-white sm:px-6 lg:px-8 lg:pb-24 lg:pt-20">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-400/20 blur-3xl" />
        <div className={`relative ${container}`}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-brand-200">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white">About Us</span>
          </nav>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.08fr_.92fr] lg:gap-14">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-brand-200 sm:text-xs">{hero.eyebrow}</p>
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.4rem]">
                {hero.title}
                <span className="block text-brand-300">{hero.titleAccent}</span>
              </h1>
              <p className="mt-6 max-w-xl leading-relaxed text-brand-50 sm:text-lg">{hero.text}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button onClick={onContact} className="btn-primary">
                  {hero.primary} <ArrowRight className="h-4 w-4" />
                </button>
                <a href="#expertise" className="btn-outline">{hero.secondary}</a>
              </div>
            </div>

            {/* Expertise ecosystem */}
            <div className="relative mx-auto grid aspect-square w-full max-w-sm place-items-center sm:max-w-md" role="img" aria-label="Techlinx expertise: consulting, engineering, delivery, innovation">
              <span aria-hidden="true" className="absolute inset-[6%] rounded-full border border-white/25" />
              <span aria-hidden="true" className="absolute inset-[22%] rounded-full border border-dashed border-white/30" />
              <div className="relative z-10 grid h-32 w-32 place-items-center rounded-3xl bg-white text-center text-base font-bold leading-snug text-brand-800 shadow-float sm:h-36 sm:w-36 sm:text-lg">
                <span>
                  {o.center.split(" ").map((w, i) => (
                    <span key={w} className="block">{w}</span>
                  ))}
                </span>
              </div>
              {o.items.map((it, i) => (
                <div key={it.label} className={`absolute rounded-xl bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 shadow-float ${pos[i]}`}>
                  <b className="block text-base text-brand-600">{it.n}</b>
                  {it.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Purpose */}
      <section id="purpose" className={`${section} scroll-mt-16`}>
        <div className={`${container} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <span className="eyebrow">{purpose.eyebrow}</span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">{purpose.title}</h2>
            <div className="mt-5 space-y-4 leading-relaxed text-slate-600">
              {purpose.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
          <StoryPanel>
            {purpose.panel.map((p) => (
              <div key={p.title}>
                <h3 className="text-lg font-bold text-brand-900">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.text}</p>
              </div>
            ))}
          </StoryPanel>
        </div>
      </section>

      {/* How we started */}
      <section id="story" className={`${section} scroll-mt-16 bg-slate-50`}>
        <div className={`${container} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <span className="eyebrow">{started.eyebrow}</span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">{started.title}</h2>
            <div className="mt-5 space-y-4 leading-relaxed text-slate-600">
              {started.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
          <StoryPanel>
            {started.panel.map((p) => (
              <div key={p.title}>
                <h3 className="text-lg font-bold text-brand-900">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  <strong className="block text-slate-800">{p.strong}</strong>
                  {p.text}
                </p>
              </div>
            ))}
          </StoryPanel>
        </div>
      </section>

      {/* Journey */}
      <section className={section}>
        <div className={container}>
          <Heading {...journey} />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {journey.steps.map((s, i) => (
              <li key={s.title} className="rounded-xl border-t-4 border-brand-500 bg-white p-6 shadow-card">
                <span className="text-sm font-bold text-brand-600">0{i + 1}</span>
                <h3 className="mt-2 font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Values */}
      <section className={`${section} bg-slate-50`}>
        <div className={container}>
          <Heading {...values} />
          <div className="grid gap-5 md:grid-cols-3">
            {values.items.map((v) => {
              const Icon = icons[v.icon];
              return (
                <article key={v.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand-50 text-brand-700"><Icon className="h-5 w-5" /></span>
                  <h3 className="mt-4 text-lg font-bold text-ink">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section id="expertise" className={`${section} scroll-mt-16`}>
        <div className={container}>
          <Heading {...expertise} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {expertise.items.map((c) => {
              const body = (
                <>
                  <strong className="block text-brand-900">{c.title}</strong>
                  <span className="mt-1.5 block text-sm leading-relaxed text-slate-600">{c.text}</span>
                  {c.href && (
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-600 transition group-hover:gap-2">
                      Learn more <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  )}
                </>
              );
              const cls = "group block rounded-xl border border-slate-200 bg-white p-5 shadow-card transition";
              return c.href ? (
                <Link key={c.title} to={c.href} className={`${cls} hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-float`}>{body}</Link>
              ) : (
                <div key={c.title} className={cls}>{body}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section id="approach" className="scroll-mt-16 bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8">
        <div className={container}>
          <Heading {...approach} light />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {approach.steps.map((s, i) => (
              <li key={s.title} className="rounded-xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-xs font-bold text-brand-700">0{i + 1}</span>
                <h3 className="mt-4 font-bold">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-100">{s.text}</p>
              </li>
            ))}
          </ol>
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
