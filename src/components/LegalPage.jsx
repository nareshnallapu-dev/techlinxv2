import { Fragment, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const TOKEN = /(\*\*.+?\*\*|\[[^\]]+\]\([^)]+\)|\[[^\]]+\])/g;

/** Tiny inline renderer: **bold**, [text](url) and [PLACEHOLDER]. */
function Inline({ text }) {
  return text.split(TOKEN).map((part, i) => {
    if (!part) return null;
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i} className="font-semibold text-slate-800"><Inline text={part.slice(2, -2)} /></strong>;
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, url] = link;
      const cls = "font-medium text-brand-700 underline decoration-brand-300 underline-offset-2 hover:text-brand-900";
      return url.startsWith("/") ? (
        <Link key={i} to={url} className={cls}>{label}</Link>
      ) : (
        <a key={i} href={url} className={cls} target={url.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{label}</a>
      );
    }
    if (part.startsWith("[") && part.endsWith("]")) {
      return (
        <mark key={i} className="rounded bg-amber-100 px-1 py-0.5 text-[0.92em] font-medium text-amber-900">{part}</mark>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

function Lines({ text }) {
  return text.split("\n").map((line, i, arr) => (
    <Fragment key={i}>
      <Inline text={line} />
      {i < arr.length - 1 && <br />}
    </Fragment>
  ));
}

export default function LegalPage({ doc }) {
  const [active, setActive] = useState(doc.sections[0].id);

  useEffect(() => {
    const prev = document.title;
    document.title = doc.metaTitle;
    return () => {
      document.title = prev;
    };
  }, [doc]);

  // Highlight the section currently being read.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const inView = new Set();
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? inView.add(e.target.id) : inView.delete(e.target.id)));
        const first = doc.sections.find((s) => inView.has(s.id));
        if (first) setActive(first.id);
      },
      { rootMargin: "-90px 0px -60% 0px" }
    );
    doc.sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [doc]);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 px-4 pb-14 pt-12 text-white sm:px-6 lg:px-8 lg:pb-16 lg:pt-16">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-400/20 blur-3xl" />
        <div className="relative mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-brand-200">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white">{doc.title}</span>
          </nav>
          <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.3em] text-brand-200 sm:text-xs">Legal &amp; Compliance</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">{doc.title}</h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-brand-50">{doc.intro}</p>
          {/* <p className="mt-5 text-sm text-brand-200">
            Effective date: {doc.effective} <span className="mx-2 opacity-50">|</span> Last updated: {doc.updated}
          </p> */}
        </div>
      </section>

      {/* Body */}
      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[240px_1fr] lg:gap-14">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <nav aria-label="On this page" className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
              <strong className="block text-sm text-ink">On this page</strong>
              <ul className="mt-3 grid gap-x-4 sm:grid-cols-2 lg:block">
                {doc.sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      aria-current={active === s.id ? "true" : undefined}
                      className={`block border-l-2 py-1.5 pl-3 text-[13px] transition ${
                        active === s.id
                          ? "border-brand-600 font-semibold text-brand-700"
                          : "border-transparent text-slate-500 hover:text-brand-700"
                      }`}
                    >
                      {s.short ? `${s.title.match(/^\d+\./)[0]} ${s.short}` : s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <article className="min-w-0 max-w-3xl">
            {/* {doc.draftNote && (
              <div className="mb-8 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900">
                <Inline text={doc.draftNote} />
              </div>
            )} */}
            {doc.sections.map((s) => (
              <section key={s.id} id={s.id} className="mt-10 scroll-mt-24 first-of-type:mt-0">
                <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">{s.title}</h2>
                {s.blocks.map((b, i) =>
                  b.p ? (
                    <p key={i} className="mt-3 leading-relaxed text-slate-600"><Lines text={b.p} /></p>
                  ) : b.ul ? (
                    <ul key={i} className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-slate-600 marker:text-brand-400">
                      {b.ul.map((li) => <li key={li}><Inline text={li} /></li>)}
                    </ul>
                  ) : (
                    <p key={i} className="mt-6 rounded-r-lg border-l-4 border-brand-500 bg-brand-50 px-5 py-4 text-sm leading-relaxed text-slate-600">{b.note}</p>
                  )
                )}
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
