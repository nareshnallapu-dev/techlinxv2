import { useEffect } from "react";
import { ArrowRight, Check, FileText, Plug, Search, Sparkles, Target, Workflow } from "lucide-react";
import { apply, approach, assistant, closing, hero, whatWeDo } from "../data/automation_.js";

const icons = { sparkles: Sparkles, workflow: Workflow, plug: Plug, search: Search, file: FileText, target: Target };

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

export default function AiAutomation({ onContact }) {
  useEffect(() => {
    const prev = document.title;
    document.title = "AI & Automation | Techlinx";
    return () => {
      document.title = prev;
    };
  }, []);

  const pos = ["left-1/2 top-2 -translate-x-1/2", "right-0 top-1/2 -translate-y-1/2", "bottom-2 left-1/2 -translate-x-1/2", "left-0 top-1/2 -translate-y-1/2"];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 px-4 pb-20 pt-14 text-white sm:px-6 lg:px-8 lg:pb-28 lg:pt-20">
        <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full border border-white/10 shadow-[0_0_0_42px_rgba(255,255,255,0.025),0_0_0_88px_rgba(255,255,255,0.02)]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-400/20 blur-3xl" />
        <div className={`${container} relative grid items-center gap-12 lg:grid-cols-1 lg:gap-14`}>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-brand-200 sm:text-xs">{hero.eyebrow}</p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              {hero.title}
              <span className="block text-brand-300">{hero.titleAccent}</span>
            </h1>
            <p className="mt-6 max-w-4xl leading-relaxed text-brand-50 sm:text-lg">{hero.text}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button onClick={onContact} className="btn-primary">
                {hero.primary} <ArrowRight className="h-4 w-4" />
              </button>
              <a href="#phenom-assistant" className="btn-outline">{hero.secondary}</a>
            </div>
          </div>

          {/* <div className="relative mx-auto grid aspect-square w-full max-w-sm place-items-center sm:max-w-md" role="img" aria-label="AI and automation ecosystem illustration">
            <span aria-hidden="true" className="absolute inset-[10%] rounded-full border border-dashed border-white/35" />
            <span aria-hidden="true" className="absolute inset-[26%] rounded-full border border-white/20" />
            <div className="relative z-10 grid h-32 w-32 place-items-center rounded-3xl bg-white text-center text-base font-bold leading-snug text-brand-800 shadow-float sm:h-36 sm:w-36 sm:text-lg">
              <span>{hero.center.map((w) => (<span key={w} className="block">{w}</span>))}</span>
            </div>
            {hero.nodes.map((n, i) => (
              <div key={n.n} className={`absolute rounded-xl bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 shadow-float ${pos[i]}`}>
                <b className="block text-base text-brand-600">{n.n}</b>
                {n.label}
              </div>
            ))}
          </div> */}
        </div>
      </section>

      {/* What we do */}
      <section className={section}>
        <div className={container}>
          <Heading {...whatWeDo} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whatWeDo.items.map((c) => {
              const Icon = icons[c.icon];
              return (
                <article key={c.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-float">
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand-50 text-brand-700"><Icon className="h-5 w-5" /></span>
                  <h3 className="mt-4 text-lg font-bold text-ink">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Where we apply it */}
      <section className={`${section} bg-slate-50`}>
        <div className={`${container} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <span className="eyebrow">{apply.eyebrow}</span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">{apply.title}</h2>
            <p className="mt-4 leading-relaxed text-slate-600">{apply.text}</p>
            <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {apply.checklist.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" /> {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-float sm:p-7">
            <h3 className="font-bold text-ink">{apply.flowTitle}</h3>
            <ol className="mt-5">
              {apply.flow.map((s, i) => (
                <li key={s}>
                  <div className="flex items-center gap-3 rounded-lg border border-slate-100 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-brand-50 text-[11px] font-bold text-brand-700">0{i + 1}</span>
                    {s}
                  </div>
                  {i < apply.flow.length - 1 && <div aria-hidden="true" className="py-1 text-center text-brand-300">↓</div>}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Phenom Virtual Assistant */}
      <section id="phenom-assistant" className="relative scroll-mt-16 overflow-hidden bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-52 h-[27rem] w-[27rem] rounded-full border border-white/15 shadow-[0_0_0_55px_rgba(255,255,255,0.03),0_0_0_110px_rgba(255,255,255,0.02)]" />
        <div className={`${container} relative grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-16`}>
          <div>
            <span className="inline-block rounded-full border border-brand-300/50 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-brand-100">{assistant.badge}</span>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-brand-200">{assistant.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{assistant.title}</h2>
            <div className="mt-5 space-y-4 leading-relaxed text-brand-100">
              {assistant.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
            <button onClick={onContact} className="btn-primary mt-8">
              {assistant.cta} <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="rounded-2xl bg-white p-5 text-ink shadow-float sm:p-6">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-700"><Sparkles className="h-5 w-5" /></span>
              <div>
                <strong className="block text-sm">{assistant.panel.name}</strong>
                <small className="text-xs text-slate-500">{assistant.panel.sub}</small>
              </div>
            </div>
            <div className="mt-4 space-y-3">
              {assistant.panel.chat.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[90%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    m.from === "user" ? "ml-auto bg-brand-700 text-white" : "bg-brand-50 text-slate-700"
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>
            <p className="mt-4 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-3 text-xs leading-relaxed text-slate-500">{assistant.panel.handoff}</p>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className={section}>
        <div className={container}>
          <Heading {...approach} />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {approach.steps.map((s, i) => (
              <li key={s.title} className="rounded-xl border-t-4 border-brand-500 bg-white p-6 shadow-card">
                <span className="text-sm font-bold text-brand-600">0{i + 1}</span>
                <h3 className="mt-2 font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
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
