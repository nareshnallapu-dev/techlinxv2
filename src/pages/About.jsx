import {
  ArrowRight,
  Award,
  BadgeCheck,
  Bug,
  ChevronRight,
  Globe,
  Handshake,
  Headset,
  MapPin,
  Network,
  Puzzle,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  User,
  Users,
} from "lucide-react";
import PhenomMark from "../components/PhenomMark.jsx";
import {
  capabilities,
  credentials,
  description,
  engagementModels,
  headline,
  history,
  leaders,
  lifecycle,
  origin,
  problems,
  regions,
  teamStructure,
} from "../data/about.js";
import { Link } from "react-router-dom";

const icons = {
  puzzle: Puzzle,
  "trending-down": TrendingDown,
  bug: Bug,
  headset: Headset,
  phenom: PhenomMark,
  network: Network,
  sparkles: Sparkles,
  shield: ShieldCheck,
  users: Users,
  badge: BadgeCheck,
  award: Award,
  handshake: Handshake,
};

function SectionHeading({ eyebrow, title, text, center = true }) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-slate-600">{text}</p>}
    </div>
  );
}

const section = "px-4 py-16 sm:px-6 sm:py-20 lg:px-8";
const container = "mx-auto max-w-7xl";

export default function About({ onContact }) {
  return (
    <>
      {/* ───────── Page hero ───────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 px-4 pb-20 pt-14 text-white sm:px-6 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-brand-300/10 blur-3xl" />
        <div className={`relative ${container}`}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-brand-200">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white">About Us</span>
          </nav>

          <div className="mt-8 grid items-end gap-10 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-brand-200 sm:text-xs">
                About Techlinx
              </p>
              <h1 style={{whiteSpace: "pre-line"}} className="mt-5 text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl">
                {headline}
              </h1>
            </div>
            <p className="text-base leading-relaxed text-brand-50 lg:col-span-2">{description}</p>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <button onClick={onContact} className="btn-primary">
              Talk to an HR Technology Expert <ArrowRight className="h-4 w-4" />
            </button>
            <a href="#leadership" className="btn-outline">Meet the Leadership</a>
          </div>
        </div>
      </section>

      {/* ───────── Origin & why we exist ───────── */}
      <section id="story" className={`${section} scroll-mt-16`}>
        <div className={`${container} grid items-center gap-12 lg:grid-cols-2`}>
          <div>
            <p className="eyebrow">Our Story</p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              {origin.title}
            </h2>
            <div className="mt-5 space-y-4 text-slate-600">
              {origin.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-brand-50 to-brand-100 p-6 shadow-card sm:p-8">
            <div className="grid grid-cols-3 gap-4 text-center">
              {origin.highlights.map((h) => (
                <div key={h.label} className="rounded-xl bg-white p-4 shadow-sm">
                  <div className="text-3xl font-extrabold text-brand-800">{h.value}</div>
                  <div className="mt-1 text-xs leading-snug text-slate-600">{h.label}</div>
                </div>
              ))}
            </div>
            <blockquote className="mt-6 border-l-4 border-brand-500 pl-4 text-lg font-semibold leading-snug text-brand-900">
              “Making HR technology work better means owning the outcome, not just the project.”
            </blockquote>
          </div>
        </div>
      </section>

      {/* ───────── Problems we solve ───────── */}
      <section className={`${section} bg-gradient-to-b from-brand-50 to-white`}>
        <div className={container}>
          <SectionHeading
            eyebrow="Why Techlinx Exists"
            title="The problems we solve"
            text="Enterprises invest heavily in talent acquisition platforms. We exist to make sure that investment keeps delivering."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {problems.map(({ icon, problem, solution }) => {
              const Icon = icons[icon];
              return (
                <div
                  key={problem}
                  className="flex gap-4 rounded-xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-card"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                    <Icon className="h-6 w-6" strokeWidth={1.6} />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-brand-900">{problem}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{solution}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────── Leadership ───────── */}
      <section id="leadership" className={`${section} scroll-mt-16`}>
        <div className={container}>
          <SectionHeading
            eyebrow="Leadership"
            title="Experience you can rely on"
            text="Our leaders bring decades of HR technology, engineering and delivery experience to every engagement."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {leaders.map((l, i) => (
              <article
                key={i}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-card"
              >
                <div className="flex h-40 items-center justify-center bg-gradient-to-br from-brand-900 via-brand-700 to-brand-500">
                  <span className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white/40 bg-white/15 text-white">
                    <User className="h-12 w-12" strokeWidth={1.4} />
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-brand-900">{l.name}</h3>
                  <p className="text-sm font-semibold text-brand-600">{l.role}</p>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-500">
                    {l.experience}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">{l.bio}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {l.focus.map((f) => (
                      <span key={f} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Team capabilities ───────── */}
      <section className={`${section} bg-gradient-to-b from-brand-50 to-white`}>
        <div className={container}>
          <SectionHeading
            eyebrow="Team Capabilities"
            title="Specialists across the full lifecycle"
            text="One team covering platform, engineering, quality and operations, so nothing falls between vendors."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map(({ icon, title, text, tags }) => {
              const Icon = icons[icon];
              return (
                <div
                  key={title}
                  className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-card"
                >
                  <Icon className="h-9 w-9 text-brand-700" strokeWidth={1.6} />
                  <h3 className="mt-5 text-lg font-bold text-brand-900">{title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{text}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {tags.map((t) => (
                      <span key={t} className="rounded-full bg-brand-50 px-2.5 py-1 text-xs text-brand-700">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────── Delivery structure ───────── */}
      <section className={section}>
        <div className={container}>
          <SectionHeading
            eyebrow="Delivery Structure"
            title="How we deliver"
            text="A clear lifecycle and a single accountable team, from first workshop to ongoing support."
          />

          <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {lifecycle.map((s, i) => (
              <li key={s.step} className="relative rounded-xl bg-gradient-to-br from-brand-900 to-brand-700 p-6 text-white">
                <span className="text-4xl font-extrabold text-brand-300/60">{s.step}</span>
                <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-100">{s.text}</p>
                {i < lifecycle.length - 1 && (
                  <ChevronRight className="absolute -right-4 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 rounded-full bg-white p-1 text-brand-600 shadow lg:block" />
                )}
              </li>
            ))}
          </ol>

          <div className="mt-10 rounded-2xl border border-brand-100 bg-brand-50/60 p-6 sm:p-8">
            <h3 className="text-lg font-bold text-brand-900">Your delivery team</h3>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {teamStructure.map((t) => (
                <div key={t.role} className="border-l-2 border-brand-400 pl-4">
                  <p className="font-semibold text-brand-800">{t.role}</p>
                  <p className="mt-1 text-sm text-slate-600">{t.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Partnership credentials ───────── */}
      <section className={`${section} bg-gradient-to-b from-brand-50 to-white`}>
        <div className={container}>
          <SectionHeading
            eyebrow="Partnership & Credentials"
            title="Recognized platform expertise"
            text="Our relationships and certifications reflect the depth of our platform and delivery experience."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {credentials.map(({ icon, title, text }) => {
              const Icon = icons[icon];
              return (
                <div key={title} className="rounded-xl border border-slate-200 bg-white p-6 text-center">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                    <Icon className="h-7 w-7" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-4 font-bold text-brand-900">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────── Company history ───────── */}
      <section className={section}>
        <div className={container}>
          <SectionHeading eyebrow="Company History" title="Our journey" />
          <ol className="relative mt-12 grid gap-8 lg:grid-cols-5 lg:gap-4">
            <div className="absolute left-[11px] top-2 h-[calc(100%-1rem)] w-0.5 bg-brand-200 lg:left-0 lg:right-0 lg:top-[11px] lg:h-0.5 lg:w-full" />
            {history.map((h, i) => (
              <li key={i} className="relative pl-10 lg:pl-0 lg:pt-10">
                <span className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full border-4 border-white bg-brand-600 shadow lg:top-0" />
                <p className="text-sm font-extrabold uppercase tracking-wider text-brand-600">{h.year}</p>
                <h3 className="mt-1 font-bold text-brand-900">{h.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{h.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── Geographic engagement model ───────── */}
      <section className={`${section} bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 text-white`}>
        <div className={container}>
          <div className="mx-auto max-w-2xl text-center">
            <Globe className="mx-auto h-10 w-10 text-brand-300" strokeWidth={1.4} />
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-brand-200">
              Geographic Engagement Model
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Global delivery, local presence
            </h2>
            <p className="mt-4 text-brand-100">
              We serve customers across the US, Europe and the Middle East with regional leads and
              coordinated delivery teams.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {regions.map((r) => (
              <div key={r.name} className="rounded-xl border border-white/15 bg-white/10 p-6 backdrop-blur">
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-brand-300" />
                  <h3 className="text-lg font-bold">{r.name}</h3>
                </div>
                <p className="mt-1 text-sm text-brand-200">{r.role}</p>
                <ul className="mt-4 space-y-2 text-sm">
                  {r.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 rounded-xl bg-white p-6 text-ink sm:grid-cols-2 lg:grid-cols-4">
            {engagementModels.map((m) => (
              <div key={m.title}>
                <p className="font-bold text-brand-800">{m.title}</p>
                <p className="mt-1 text-sm text-slate-600">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
