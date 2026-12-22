import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Bug,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe,
  Headset,
  Layers,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Minus,
  Network,
  Phone,
  Pause,
  Play,
  Plus,
  Quote,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
  X,
} from "lucide-react";
import TechlinxMark from "../components/TechlinxMark.jsx";
import SolutionsSlider from "../components/SolutionsSlider.jsx";
import { subscribeNewsletter } from "../lib/api.js";
import {
  capabilities,
  clients,
  comparison,
  contact,
  faqs,
  hero,
  impact,
  onboarding,
  testimonials,
} from "../data/enterprise.js";

const icons = {
  layers: Layers,
  clock: Clock,
  wallet: Wallet,
  globe: Globe,
  users: Users,
  bug: Bug,
  techlinx: TechlinxMark,
  network: Network,
  sparkles: Sparkles,
  shield: ShieldCheck,
  headset: Headset,
  chart: BarChart3,
  lock: Lock,
};

const section = "px-4 py-16 sm:px-6 sm:py-20 lg:px-8";
const container = "mx-auto max-w-7xl";

function SectionHeading({ eyebrow, title, text, light = false }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && <p className={`eyebrow ${light ? "!text-brand-200" : ""}`}>{eyebrow}</p>}
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
      {text && <p className={`mt-4 ${light ? "text-brand-100" : "text-slate-600"}`}>{text}</p>}
    </div>
  );
}

/* ───────── Count-up number that animates when scrolled into view ───────── */
function CountUp({ value, suffix = "" }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf;
    const run = () => {
      const start = performance.now();
      const dur = 1400;
      const tick = (t) => {
        const p = Math.min((t - start) / dur, 1);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

/* ───────── Testimonial carousel ───────── */
function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = testimonials.length;
  const go = (d) => setI((x) => (x + d + count) % count);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((x) => (x + 1) % count), 6000);
    return () => clearInterval(id);
  }, [paused, count]);

  return (
    <div
      className="relative mx-auto mt-12 max-w-3xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${i * 100}%)` }}
        >
          {testimonials.map((t, idx) => (
            <figure key={idx} className="w-full shrink-0 p-8 sm:p-10" aria-hidden={idx !== i}>
              <Quote className="h-9 w-9 text-brand-300" />
              <div className="mt-3 flex gap-1 text-amber-400" aria-label="5 out of 5 stars">
                {"★★★★★"}
              </div>
              <blockquote className="mt-4 text-lg leading-relaxed text-ink">{t.quote}</blockquote>
              <figcaption className="mt-6">
                <p className="font-bold text-brand-900">{t.name}</p>
                <p className="text-sm text-slate-500">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button onClick={() => go(-1)} aria-label="Previous testimonial" className="rounded-full border border-brand-200 p-2 text-brand-700 transition hover:bg-brand-50">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex gap-2">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Show testimonial ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all ${idx === i ? "w-8 bg-brand-600" : "w-2.5 bg-brand-200"}`}
            />
          ))}
        </div>
        <button onClick={() => go(1)} aria-label="Next testimonial" className="rounded-full border border-brand-200 p-2 text-brand-700 transition hover:bg-brand-50">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

/* ───────── FAQ accordion ───────── */
function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <div className="mx-auto mt-12 max-w-3xl divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
      {faqs.map((f, idx) => {
        const isOpen = open === idx;
        return (
          <div key={f.q}>
            <h3>
              <button
                onClick={() => setOpen(isOpen ? null : idx)}
                aria-expanded={isOpen}
                aria-controls={`faq-${idx}`}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-brand-900 transition hover:bg-brand-50/60 sm:px-6"
              >
                {f.q}
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                  {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>
            </h3>
            <div
              id={`faq-${idx}`}
              role="region"
              className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600 sm:px-6">{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ───────── Newsletter form ───────── */
function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      await subscribeNewsletter(email);
      setStatus("success");
      setEmail("");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  };

  return (
    <section className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl rounded-3xl bg-gradient-to-br from-brand-900 via-brand-700 to-brand-600 p-8 text-center text-white shadow-float sm:p-12">
        <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          Straight from our desk, to your inbox
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-brand-100">
          HR technology insights, platform updates and practical playbooks — no spam.
        </p>

        {status === "success" ? (
          <div className="mt-8 flex items-center justify-center gap-2 text-lg font-semibold" role="status">
            <CheckCircle2 className="h-6 w-6 text-green-300" />
            Thank you! You have successfully joined our subscriber list.
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
            <label className="sr-only" htmlFor="newsletter-email">Email address</label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your work email"
              className="flex-1 rounded-md border border-white/30 bg-white px-4 py-3 text-sm text-ink outline-none focus:ring-2 focus:ring-brand-300"
            />
            <button type="submit" disabled={status === "loading"} className="btn-primary disabled:opacity-70">
              {status === "loading" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Loading…
                </>
              ) : (
                "Subscribe"
              )}
            </button>
          </form>
        )}
        {status === "error" && (
          <p className="mt-3 text-sm text-red-200" role="alert">{error}</p>
        )}
      </div>
    </section>
  );
}

/* ───────── Client logo strip: always auto-scrolls; user can pause ───────── */
function ClientStrip() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="relative z-10 mx-auto -mt-20 max-w-5xl px-4 sm:px-6 lg:px-8" aria-label="Clients">
      <div className="grid gap-6 rounded-2xl bg-white p-6 shadow-float sm:grid-cols-1 sm:gap-0 sm:p-8">
      <p className="px-4 text-center text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
        Trusted by enterprises across the US, Europe &amp; Middle East
      </p>
      <div className="group relative mt-6 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent" />
        {/* Two identical halves, each wider than a wide screen, so the -50% loop is seamless */}
        <div
          className="flex w-max client-marquee group-hover:[animation-play-state:paused]"
          style={{ animationPlayState: paused ? "paused" : undefined }}
        >
          {[0, 1].map((half) => (
            <div key={half} className="flex shrink-0 gap-6 pr-6" aria-hidden={half === 1}>
              {[...clients, ...clients].map((c, i) => (
                <div
                  key={i}
                  className="flex h-16 w-44 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white px-5"
                >
                  <img
                    src={c.logo}
                    alt={half === 0 ? c.name : ""}
                    draggable="false"
                    className="max-h-10 w-full object-contain opacity-100 transition duration-100 hover:opacity-100 hover:grayscale-0"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      {/* <div className="mt-4 flex justify-center">
        <button
          onClick={() => setPaused((v) => !v)}
          aria-pressed={paused}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-500 transition hover:bg-slate-50 hover:text-brand-700"
        >
          {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          {paused ? "Play" : "Pause"} logos
        </button>
      </div> */}
      </div>
    </section>
  );
}

/* ───────── Page ───────── */
export default function EnterpriseSolutions({ onContact }) {
  useEffect(() => {
    const prev = document.title;
    document.title = "Enterprise HR Technology Solutions | Techlinx";
    return () => {
      document.title = prev;
    };
  }, []);
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 pb-28 pt-14 text-white sm:pb-32 lg:pb-36 lg:pt-16">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-brand-300/10 blur-3xl" />
        <div className={`relative ${container}`}>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-brand-200 px-4 sm:px-6 lg:px-8">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/#solutions" className="hover:text-white">Solutions</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white">Enterprise Solutions</span>
          </nav>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-1 max-w-5xl px-4 sm:px-6 lg:px-8">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-brand-200 sm:text-xs">
                {hero.eyebrow}
              </p>
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
                {hero.title}
              </h1>
              <p className="mt-6 max-w-4xl text-base leading-relaxed text-brand-50 sm:text-lg">{hero.text}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button onClick={onContact} className="btn-primary">
                  Get Started Now <ArrowRight className="h-4 w-4" />
                </button>
                <a href="#capabilities" className="btn-outline">View Capabilities</a>
              </div>
            </div>

            {/* Decorative platform mock */}
            <div className="relative mx-auto hidden w-full max-w-md lg:hidden">
              <div className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-float backdrop-blur">
                <div className="flex items-center gap-3">
                  <TechlinxMark className="h-8 w-8 text-brand-200" />
                  <div>
                    <p className="text-sm font-semibold">Enterprise Talent Platform</p>
                    <p className="text-xs text-brand-200">Implement · Integrate · Automate · Run</p>
                  </div>
                </div>
                <div className="mt-6 space-y-3">
                  {["Career Sites & CRM", "ATS / HRIS Integrations", "AI & Automation", "QA & Release Validation", "Managed Services"].map((s, i) => (
                    <div key={s} className="flex items-center justify-between rounded-lg bg-white/10 px-4 py-3 text-sm">
                      <span>{s}</span>
                      <span className="flex items-center gap-1 text-xs text-green-300">
                        <Check className="h-3.5 w-3.5" /> Covered
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ClientStrip />

      {/* Problems */}
      {/* <section id="challenges" className={`${section} scroll-mt-16`}>
        <div className={container}>
          <SectionHeading
            eyebrow="The Challenge"
            title="Why Enterprise HR Technology Programs Struggle"
            text="Large organizations face the same obstacles again and again. We built our services around removing them."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {problems.map(({ icon, title, points }) => {
              const Icon = icons[icon];
              return (
                <div key={title} className="rounded-xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-card">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                    <Icon className="h-6 w-6" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-brand-900">{title}</h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    {points.map((p) => (
                      <li key={p} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section> */}

      {/* Solutions (alternating blocks) */}
      <section id="enterprise-solutions" className={`${section} scroll-mt-16 bg-white to-white`}>
        <div className={container}>
          <SectionHeading
            eyebrow="Our Enterprise Solution"
            title="Everything Your Platform Needs, Under One Team"
            text="Seven connected service lines that cover the full HR technology lifecycle."
          />
          <SolutionsSlider onContact={onContact} />
        </div>
      </section>

      {/* Delivery banner */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className={`${container} relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 px-6 py-14 text-center text-white sm:px-12`}>
          <div className="pointer-events-none absolute -left-16 top-0 h-60 w-60 rounded-full bg-brand-400/20 blur-3xl" />
          <h2 className="relative mx-auto max-w-3xl text-2xl font-extrabold tracking-tight sm:text-4xl">
            {onboarding.title}
          </h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-brand-100">{onboarding.text}</p>
          <div className="relative mt-7 flex flex-wrap justify-center gap-2">
            {onboarding.chips.map((c, i) => (
              <span key={c} className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm backdrop-blur">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[11px] font-bold text-brand-800">{i + 1}</span>
                {c}
              </span>
            ))}
          </div>
          <button onClick={onContact} className="btn-primary relative mt-8">
            Book a Demo <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Comparison */}
      <section id="compare" className={`${section} scroll-mt-16`}>
        <div className={container}>
          <SectionHeading
            eyebrow="Why Techlinx"
            title="Why Enterprises Choose Techlinx Over Conventional HR Tech Services"
          />
          <div className="mt-12 overflow-x-auto rounded-2xl border border-slate-200 shadow-card">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr>
                  <th className="bg-slate-50 px-5 py-4 font-semibold text-slate-500">Capability</th>
                  <th className="bg-brand-700 px-5 py-4 font-bold text-white">Techlinx</th>
                  <th className="bg-slate-50 px-5 py-4 font-semibold text-slate-500">Typical Alternatives</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {comparison.map(([cap, us, them]) => (
                  <tr key={cap} className="hover:bg-brand-50/40">
                    <td className="px-5 py-4 font-semibold text-brand-900">{cap}</td>
                    <td className="bg-brand-50/60 px-5 py-4">
                      <span className="flex items-start gap-2 text-ink">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-600" strokeWidth={3} /> {us}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slate-500">
                      <span className="flex items-start gap-2">
                        <X className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" /> {them}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8 text-center">
            <button onClick={onContact} className="btn-solid">
              Explore the Platform <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className={`${section} scroll-mt-16 bg-gradient-to-b from-brand-50 to-white`}>
        <div className={container}>
          <SectionHeading
            eyebrow="Key Capabilities"
            title="Key Capabilities and Benefits of Our Enterprise Solution"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((c) => (
              <div key={c.n} className="relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-card">
                <span className="absolute -right-2 -top-4 text-8xl font-extrabold text-brand-100/70">{c.n}</span>
                <h3 className="relative text-lg font-bold text-brand-900">{c.title}</h3>
                <ul className="relative mt-4 space-y-2 text-sm text-slate-600">
                  {c.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" strokeWidth={3} />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl bg-gradient-to-r from-brand-800 to-brand-600 p-8 text-center text-white sm:flex-row sm:text-left">
            <div>
              <h3 className="text-xl font-bold">See these capabilities in action.</h3>
              <p className="mt-1 text-brand-100">Book a short walkthrough with an HR technology expert.</p>
            </div>
            <button onClick={onContact} className="btn-primary shrink-0">
              Unlock These Capabilities <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Impact numbers */}
      <section className={section}>
        <div className={container}>
          <SectionHeading eyebrow="Our Impact" title="Our Impact and Numbers" text="Letting the numbers talk." />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {impact.map((m) => (
              <div key={m.label} className="rounded-2xl border border-brand-100 bg-gradient-to-b from-brand-50 to-white p-8 text-center">
                <div className="text-5xl font-extrabold text-brand-800">
                  <CountUp value={m.value} suffix={m.suffix} />
                </div>
                <p className="mt-2 text-sm text-slate-600">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {/* <section className={`${section} bg-gradient-to-b from-brand-50 to-white`}>
        <div className={container}>
          <SectionHeading eyebrow="Testimonials" title="Client Feedback on Our Services" />
          <Testimonials />
        </div>
      </section> */}

      {/* FAQ */}
      {/* <section id="faq" className={`${section} scroll-mt-16`}>
        <div className={container}>
          <SectionHeading
            eyebrow="FAQs"
            title="Frequently Asked Questions"
            text="Got a question? We're here to answer."
          />
          <FAQ />
          <div className="mt-10 text-center">
            <p className="text-lg font-bold text-brand-900">Wondering if we can live up to it?</p>
            <p className="mt-1 text-slate-600">The best way to find out is a conversation.</p>
            <button onClick={onContact} className="btn-solid mt-5">
              Talk to an HR Technology Expert <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section> */}

      {/* Contact */}
      {/* <section id="contact" className={`${section} scroll-mt-16 bg-gradient-to-b from-brand-50 to-white`}>
        <div className={container}>
          <SectionHeading eyebrow="Contact Us" title="Let's talk about your HR technology" />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {contact.offices.map((o) => (
              <div key={o.region} className="rounded-xl border border-slate-200 bg-white p-6">
                <MapPin className="h-6 w-6 text-brand-600" />
                <h3 className="mt-3 font-bold text-brand-900">{o.region}</h3>
                <p className="mt-1 text-sm text-slate-600">{o.address}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-5">
              <Phone className="h-5 w-5 text-brand-600" />
              <span className="text-sm">{contact.phone}</span>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-5">
              <Mail className="h-5 w-5 text-brand-600" />
              <span className="text-sm">{contact.email}</span>
            </div>
            <button onClick={onContact} className="btn-solid">
              Send Us a Message <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section> */}

      {/* <Newsletter /> */}
    </>
  );
}
