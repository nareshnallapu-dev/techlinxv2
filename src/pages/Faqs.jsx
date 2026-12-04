import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Bug,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe,
  Headset,
  Layers,
  Lock,
  Minus,
  Network,
  Plus,
  Quote,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
  X,
} from "lucide-react";
import PhenomMark from "../components/PhenomMark.jsx";
import {
  faqs,
  testimonials,
} from "../data/enterprise.js";

import { hero } from "../data/faqs.js";

const icons = {
  layers: Layers,
  clock: Clock,
  wallet: Wallet,
  globe: Globe,
  users: Users,
  bug: Bug,
  phenom: PhenomMark,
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



/* ───────── Page ───────── */
export default function Faqs({ onContact }) {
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
            <Link to="#resources" className="hover:text-white">Resources</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white">FAQs</span>
          </nav>

          <div className="mt-8 grid items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-brand-200 sm:text-xs">
                {hero.eyebrow}
              </p>
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
                {hero.title}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-brand-50 sm:text-lg">{hero.text}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button className="btn-primary">
                  <a className="flex items-center align-center justify-between" href="#faq">
                  Take a look &nbsp; <ArrowRight className="h-4 w-4" />
                  </a>
                </button>
                {/* <a href="#capabilities" className="btn-outline">View Capabilities</a> */}
              </div>
            </div>

            {/* Decorative platform mock */}
            <div className="relative mx-auto hidden w-full max-w-md lg:block">
              <div className="rounded-3xl border-0 border-white/20 bg-white/10 p-0 shadow-float backdrop-blur">
                <img
                  src="/images/faqs/faqs.png"
                  alt="Enterprise HR Technology Solutions"
                  className="aspect-[4/3] w-full rounded-3xl border border-white/20 object-cover shadow-float"
                />
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* FAQ */}
      <section id="faq" className={`${section} scroll-mt-16`}>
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
      </section>

      {/* Testimonials */}
      <section className={`${section} bg-gradient-to-b from-brand-50 to-white`}>
        <div className={container}>
          <SectionHeading eyebrow="Testimonials" title="Client Feedback on Our Services" />
          <Testimonials />
        </div>
      </section>
    </>
  );
}
