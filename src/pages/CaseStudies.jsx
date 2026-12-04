import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  Ban,
  Building2,
  Check,
  ChevronRight,
  Eye,
  Headset,
  Hourglass,
  Network,
  Rocket,
  Scale,
  ShieldCheck,
  Target,
  UserCog,
  Wrench,
  Layers,
} from "lucide-react";
import CTA from "../components/CTA.jsx";
import { caseStudies, closing, hero, principles } from "../data/caseStudies.js";

const icons = {
  eye: Eye,
  badge: BadgeCheck,
  ban: Ban,
  scale: Scale,
  rocket: Rocket,
  network: Network,
  headset: Headset,
};

const section = "px-4 py-16 sm:px-6 sm:py-20 lg:px-8";
const container = "mx-auto max-w-7xl";

// Text in [square brackets] is a placeholder: shown in grey italics.
const isPlaceholder = (t) => typeof t === "string" && t.trim().startsWith("[");
function Txt({ children, className = "" }) {
  return (
    <span className={`${className} ${isPlaceholder(children) ? "italic text-slate-400" : ""}`}>{children}</span>
  );
}

function DraftBadge({ light = false }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
        light ? "bg-amber-300/20 text-amber-200" : "bg-amber-100 text-amber-800"
      }`}
    >
      <Hourglass className="h-3.5 w-3.5" /> Placeholder content
    </span>
  );
}

function Block({ icon: Icon, title, children }) {
  return (
    <div>
      <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-brand-700">
        <Icon className="h-4 w-4" /> {title}
      </h4>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function BulletList({ items }) {
  return (
    <ul className="space-y-2.5 text-[15px] text-slate-700">
      {items.map((p) => (
        <li key={p} className="flex gap-3">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
          <Txt>{p}</Txt>
        </li>
      ))}
    </ul>
  );
}

function Outcomes({ outcomes }) {
  // Only outcomes that state how they were verified are ever displayed.
  const verified = (outcomes || []).filter((o) => o && o.text && o.source);
  if (verified.length === 0) {
    return (
      <div className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-600">
        <p className="flex items-center gap-2 font-semibold text-slate-700">
          <ShieldCheck className="h-4 w-4 text-brand-600" /> Outcomes pending verification
        </p>
        <p className="mt-1">
          Results are added only once confirmed by the customer or supported by project records. We do not publish
          estimates or illustrative figures.
        </p>
      </div>
    );
  }
  return (
    <ul className="space-y-3">
      {verified.map((o) => (
        <li key={o.text} className="flex gap-3 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
          <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <div>
            <p className="font-medium text-ink">{o.text}</p>
            <p className="mt-1 text-xs text-emerald-700">Verified: {o.source}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function CaseStudies({ onContact }) {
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
            <span>Resources</span>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white">Case Studies</span>
          </nav>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-brand-200 sm:text-xs">{hero.eyebrow}</p>
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">{hero.title}</h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-brand-50 sm:text-lg">{hero.text}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={`#${caseStudies[0].id}`} className="btn-primary">
                  Read the Stories <ArrowRight className="h-4 w-4" />
                </a>
                <button onClick={onContact} className="btn-outline">Discuss Your Project</button>
              </div>
            </div>

            {/* Story index card */}
            <div className="mx-auto w-full max-w-lg rounded-3xl border border-white/20 bg-white/10 p-5 shadow-float backdrop-blur sm:p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-200">In this collection</p>
              <ul className="mt-4 space-y-3">
                {caseStudies.map((c) => {
                  const Icon = icons[c.icon];
                  return (
                    <li key={c.id}>
                      <a
                        href={`#${c.id}`}
                        className="group flex items-center gap-4 rounded-xl bg-white/10 p-4 transition hover:bg-white/20"
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-brand-700">
                          <Icon className="h-5 w-5" strokeWidth={1.8} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[11px] font-bold uppercase tracking-wider text-brand-200">{c.service}</span>
                          <span className="block text-sm font-semibold leading-snug">{c.title}</span>
                        </span>
                        <ArrowRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-1" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Publishing principles */}
      <section className={section}>
        <div className={container}>
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">{principles.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{principles.title}</h2>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {principles.items.map(({ icon, title, text }) => {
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
        </div>
      </section>

      {/* Case studies */}
      <section className={`${section} bg-gradient-to-b from-brand-50 to-white`}>
        <div className={`${container} space-y-14`}>
          {caseStudies.map((c) => {
            const Icon = icons[c.icon];
            return (
              <article
                key={c.id}
                id={c.id}
                className="scroll-mt-20 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card"
              >
                {/* Header */}
                <header className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-700 to-brand-600 px-6 py-8 text-white sm:px-10 sm:py-10">
                  <span className="pointer-events-none absolute -right-2 -top-6 text-[9rem] font-extrabold leading-none text-white/10">
                    {c.number}
                  </span>
                  <div className="relative flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-widest">
                      <Icon className="h-4 w-4" /> {c.service}
                    </span>
                    {c.status === "draft" && <DraftBadge light />}
                  </div>
                  <h2 className="relative mt-4 max-w-3xl text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                    {c.title}
                  </h2>
                </header>

                <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-3">
                  {/* Sidebar */}
                  <aside className="space-y-8 rounded-2xl bg-brand-50/60 p-6 lg:col-span-1">
                    <Block icon={Building2} title="Customer profile">
                      <dl className="space-y-3 text-[15px]">
                        {[
                          ["Industry", c.profile.industry],
                          ["Profile", c.profile.size],
                          ["Regions", c.profile.regions],
                        ].map(([k, v]) => (
                          <div key={k}>
                            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">{k}</dt>
                            <dd className="mt-0.5 text-slate-700"><Txt>{v}</Txt></dd>
                          </div>
                        ))}
                      </dl>
                    </Block>

                    <Block icon={Layers} title="Technology landscape">
                      <div className="flex flex-wrap gap-2">
                        {c.landscape.map((t) => (
                          <span
                            key={t}
                            className={`rounded-full border px-3 py-1 text-sm ${
                              isPlaceholder(t)
                                ? "border-dashed border-slate-300 italic text-slate-400"
                                : "border-brand-200 bg-white font-medium text-brand-800"
                            }`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </Block>

                    <Block icon={UserCog} title="Techlinx responsibility">
                      <BulletList items={c.responsibility} />
                    </Block>
                  </aside>

                  {/* Main */}
                  <div className="space-y-8 lg:col-span-2">
                    <Block icon={Target} title="Business challenge">
                      <p className="text-[15px] leading-relaxed text-slate-700"><Txt>{c.challenge}</Txt></p>
                    </Block>
                    <Block icon={Wrench} title="Technical approach">
                      <BulletList items={c.approach} />
                    </Block>
                    <Block icon={AlertTriangle} title="Delivery challenges">
                      <BulletList items={c.deliveryChallenges} />
                    </Block>
                    <Block icon={BadgeCheck} title="Verified outcomes">
                      <Outcomes outcomes={c.outcomes} />
                    </Block>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Closing */}
      <section className={section}>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight">{closing.title}</h2>
          <p className="mt-3 text-slate-600">{closing.text}</p>
          <button onClick={onContact} className="btn-solid mt-6">
            Talk to an HR Technology Expert <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* <CTA onContact={onContact} /> */}
    </>
  );
}
