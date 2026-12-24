import { useEffect, useState } from "react";
import {
  ArrowLeftRight, ArrowRight, Building2, Check, CheckCircle2, ClipboardCheck, Clock, Globe,
  Layers, LayoutGrid, Loader2, Mail, Plug, Sparkles, Target, TrendingUp, Zap,
} from "lucide-react";
import { submitContact } from "../lib/api.js";
import {
  approach, band, bring, ecosystem, enquiry, hero, models, who,
} from "../data/partners.js";

const icons = {
  trend: TrendingUp, target: Target, plug: Plug, grid: LayoutGrid, building: Building2, layers: Layers,
  swap: ArrowLeftRight, check: ClipboardCheck, clock: Clock, sparkles: Sparkles, bolt: Zap, mail: Mail, globe: Globe,
};

const section = "px-4 py-16 sm:px-6 sm:py-20 lg:px-8";
const container = "mx-auto max-w-7xl";
const field =
  "mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200";

function Heading({ eyebrow, title, text }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{title}</h2>
      {text && <p className="mt-3 text-slate-600">{text}</p>}
    </div>
  );
}

const emptyForm = { name: "", email: "", company: "", website: "", country: "", type: "", interest: "", message: "", botcheck: false };

function EnquiryForm() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      // Re-uses the contact pipeline (Web3Forms or the Node backend).
      await submitContact({
        name: form.name,
        email: form.email,
        company: form.company,
        website: form.website,
        country: form.country,
        type: form.type,
        interest: `Partnership: ${form.interest}`.slice(0, 80),
        subject: `Techlinx Partnership Enquiry – ${form.company}`,
        botcheck: form.botcheck,
        message: [
          `Company website: ${form.website || "Not provided"}`,
          `Country / Region: ${form.country}`,
          `Organization type: ${form.type}`,
          `Partnership interest: ${form.interest}`,
          "",
          "Opportunity:",
          form.message,
        ].join("\n"),
      });
      setStatus("success");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-float" role="status">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
        <h3 className="mt-4 text-xl font-bold text-ink">Thank you — we've received your enquiry.</h3>
        <p className="mt-2 text-sm text-slate-600">Our partnerships team will review it and get in touch.</p>
        <button
          type="button"
          onClick={() => { setForm(emptyForm); setStatus("idle"); }}
          className="mt-6 text-sm font-semibold text-brand-700 hover:text-brand-900"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-float sm:p-8">
      <h3 className="text-xl font-bold text-ink">{enquiry.formTitle}</h3>
      <p className="mt-1 text-sm text-slate-500">{enquiry.formText}</p>

      {/* Honeypot – hidden from people, bots tend to tick it */}
      <input
        type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true"
        className="hidden" checked={form.botcheck} onChange={(e) => setForm({ ...form, botcheck: e.target.checked })}
      />

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-semibold text-slate-600">Your name *
          <input name="name" required value={form.name} onChange={update} placeholder="Full name" className={field} />
        </label>
        <label className="block text-xs font-semibold text-slate-600">Business email *
          <input name="email" type="email" required value={form.email} onChange={update} placeholder="name@company.com" className={field} />
        </label>
        <label className="block text-xs font-semibold text-slate-600">Company name *
          <input name="company" required value={form.company} onChange={update} placeholder="Organization" className={field} />
        </label>
        <label className="block text-xs font-semibold text-slate-600">Company website
          <input name="website" type="url" value={form.website} onChange={update} placeholder="https://" className={field} />
        </label>
        <label className="block text-xs font-semibold text-slate-600">Country / Region *
          <input name="country" required value={form.country} onChange={update} placeholder="e.g. United Kingdom" className={field} />
        </label>
        <label className="block text-xs font-semibold text-slate-600">Organization type *
          <select name="type" required value={form.type} onChange={update} className={field}>
            <option value="">Select organization type</option>
            {enquiry.orgTypes.map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
        <label className="block text-xs font-semibold text-slate-600 sm:col-span-2">Partnership interest *
          <select name="interest" required value={form.interest} onChange={update} className={field}>
            <option value="">Select an area</option>
            {enquiry.interests.map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
        <label className="block text-xs font-semibold text-slate-600 sm:col-span-2">Tell us about the opportunity *
          <textarea
            name="message" rows={4} required value={form.message} onChange={update} className={field}
            placeholder="Briefly describe your organization, requirement or collaboration idea."
          />
        </label>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-slate-400">{enquiry.note}</p>

      {status === "error" && (
        <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">{error}</p>
      )}

      <button type="submit" disabled={status === "loading"} className="btn-solid mt-5 w-full disabled:opacity-60">
        {status === "loading" ? (<><Loader2 className="h-4 w-4 animate-spin" /> Sending…</>) : (<>{enquiry.submit} <ArrowRight className="h-4 w-4" /></>)}
      </button>
    </form>
  );
}

export default function Partners() {
  useEffect(() => {
    const prev = document.title;
    document.title = "Partners | Techlinx – Bridging Innovation";
    return () => {
      document.title = prev;
    };
  }, []);

  const nodePos = ["left-1/2 top-0 -translate-x-1/2 -translate-y-1/3", "right-0 top-1/2 translate-x-1/4 -translate-y-1/2", "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/3", "left-0 top-1/2 -translate-x-1/4 -translate-y-1/2"];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 px-4 pb-20 pt-14 text-white sm:px-6 lg:px-8 lg:pb-28 lg:pt-20">
        <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full border border-white/10 shadow-[0_0_0_42px_rgba(255,255,255,0.025),0_0_0_88px_rgba(255,255,255,0.02)]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-400/20 blur-3xl" />
        <div className={`${container} relative grid items-center gap-12 lg:grid-cols-1 lg:gap-14`}>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-brand-200 sm:text-xs">{hero.eyebrow}</p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.4rem]">{hero.title}
              <span className="block text-brand-300">{hero.titleAccent}</span>
            </h1>
            <p className="mt-6 max-w-4xl leading-relaxed text-brand-50 sm:text-lg">{hero.text}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#partner-enquiry" className="btn-primary">{hero.primary} <ArrowRight className="h-4 w-4" /></a>
              <a href="#models" className="btn-outline">{hero.secondary}</a>
            </div>
          </div>

          {/* <div className="relative mx-auto grid aspect-square w-full max-w-[19rem] place-items-center sm:max-w-sm" role="img" aria-label="Techlinx partner ecosystem">
            <span aria-hidden="true" className="absolute inset-0 rounded-full border border-white/30" />
            <span aria-hidden="true" className="absolute inset-[10%] rounded-full border border-white/20" />
            <span aria-hidden="true" className="absolute inset-[22%] rounded-full border border-white/15" />
            <div className="relative z-10 grid h-28 w-28 place-items-center rounded-3xl border border-white/40 bg-white/15 text-center text-xs font-bold leading-snug backdrop-blur-sm sm:h-32 sm:w-32">
              <span>{hero.hub.map((w) => <span key={w} className="block">{w}</span>)}</span>
            </div>
            {hero.nodes.map((n, i) => {
              const Icon = icons[n.icon];
              return (
                <div key={n.label} className={`absolute grid h-[4.5rem] w-[4.5rem] place-items-center rounded-2xl bg-white text-center text-[10px] font-bold leading-tight text-brand-700 shadow-float ${nodePos[i]}`}>
                  <span><Icon className="mx-auto mb-1 h-5 w-5" />{n.label}</span>
                </div>
              );
            })}
          </div> */}
        </div>
      </section>

      {/* Who */}
      <section className={`bg-slate-50 ${section}`}>
        <div className={container}>
          <Heading {...who} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {who.items.map((c) => {
              const Icon = icons[c.icon];
              return (
                <article key={c.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-float">
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand-50 text-brand-700"><Icon className="h-5 w-5" /></span>
                  <h3 className="mt-4 font-bold text-ink">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Existing partners */}
      {/* <section id="existing-partners" className={`${section} scroll-mt-16 bg-slate-50`}>
        <div className={container}>
          <Heading eyebrow={ecosystem.eyebrow} title={ecosystem.title} text={ecosystem.text} />
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-3" aria-label="Existing Techlinx partners">
            {ecosystem.partners.map((p) => {
              const inner = (
                <>
                  {p.logo ? (
                    <img src={p.logo} alt={`${p.name} logo`} className="max-h-12 max-w-[10.5rem] object-contain" />
                  ) : (
                    <span className="text-sm font-bold tracking-widest text-slate-400">{p.name}</span>
                  )}
                  <small className="text-[10px] uppercase tracking-wider text-slate-500">{p.type}</small>
                </>
              );
              const cls = "flex min-h-28 flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white p-5 text-center transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card";
              return (
                <li key={p.name}>
                  {p.href ? (
                    <a href={p.href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="mt-5 text-center text-xs text-slate-400">{ecosystem.caption}</p>
        </div>
      </section> */}

      {/* What we bring */}
      <section className={section}>
        <div className={container}>
          <Heading {...bring} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {bring.items.map((c) => {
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

      {/* Models */}
      <section id="models" className={`${section} scroll-mt-16 bg-slate-50`}>
        <div className={container}>
          <Heading {...models} />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {models.items.map((m) => (
              <article key={m.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-float">
                <p className="text-[11px] font-bold uppercase tracking-widest text-brand-500">{m.tag}</p>
                <h3 className="mt-2 text-lg font-bold text-ink">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{m.text}</p>
                <ul className="mt-4 space-y-2">
                  {m.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm text-slate-600">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" /> {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Band */}
      <section className="bg-gradient-to-r from-brand-900 to-brand-600 px-4 py-14 text-white sm:px-6 lg:px-8">
        <div className={`${container} flex flex-col items-start justify-between gap-6 md:flex-row md:items-center`}>
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{band.title}</h2>
            <p className="mt-2 max-w-2xl text-sm text-brand-100">{band.text}</p>
          </div>
          <a href="#partner-enquiry" className="btn-primary shrink-0">{band.cta} <ArrowRight className="h-4 w-4" /></a>
        </div>
      </section>

      {/* Approach */}
      <section className={section}>
        <div className={`${container} grid items-center gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16`}>
          <div>
            <span className="eyebrow">{approach.eyebrow}</span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">{approach.title}</h2>
            <p className="mt-4 leading-relaxed text-slate-600">{approach.text}</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {approach.items.map((b) => (
              <div key={b.title} className="flex gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700"><Check className="h-3.5 w-3.5" /></span>
                <div>
                  <strong className="block text-sm text-ink">{b.title}</strong>
                  <span className="text-sm text-slate-500">{b.text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section id="partner-enquiry" className={`${section} scroll-mt-16 bg-slate-50`}>
        <div className={`${container} grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-14`}>
          <div>
            <span className="eyebrow">{enquiry.eyebrow}</span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">{enquiry.title}</h2>
            <p className="mt-4 leading-relaxed text-slate-600">{enquiry.text}</p>
            <ul className="mt-6 space-y-3">
              {enquiry.bullets.map((b) => {
                const Icon = icons[b.icon];
                return (
                  <li key={b.text} className="flex items-center gap-3 text-sm text-slate-600">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-50 text-brand-700"><Icon className="h-4 w-4" /></span>
                    {b.text}
                  </li>
                );
              })}
            </ul>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
