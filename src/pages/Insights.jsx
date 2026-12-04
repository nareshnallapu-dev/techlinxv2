import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarClock,
  ChevronRight,
  ClipboardList,
  Database,
  GitBranch,
  Headset,
  Network,
  Search,
  X,
} from "lucide-react";
import CTA from "../components/CTA.jsx";
import NewsletterSignup from "../components/NewsletterSignup.jsx";
import { articles, categories, hero, rhythm } from "../data/insights.js";

const categoryIcons = {
  Implementation: ClipboardList,
  Operations: Headset,
  Integrations: Network,
  "Release Management": GitBranch,
  "Data Quality": Database,
};

const section = "px-4 py-16 sm:px-6 sm:py-20 lg:px-8";
const container = "mx-auto max-w-7xl";

const isPublished = (a) => a.status === "published";
const readMinutes = (a) => {
  const words = (a.body || []).map((b) => (b.text || (b.items || []).join(" "))).join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
};
const fmtDate = (d) =>
  d ? new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";

function StatusBadge({ article, nextUp, dark = false }) {
  if (isPublished(article)) return null;
  const base = "rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider";
  return nextUp ? (
    <span className={`${base} ${dark ? "bg-white text-brand-800" : "bg-brand-600 text-white"}`}>Next up</span>
  ) : (
    <span className={`${base} ${dark ? "bg-white/15 text-brand-100" : "bg-slate-100 text-slate-600"}`}>Coming soon</span>
  );
}

function ArticleCard({ article, nextUp }) {
  const Icon = categoryIcons[article.category] || ClipboardList;
  const body = (
    <>
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-700">
          <Icon className="h-3.5 w-3.5" /> {article.category}
        </span>
        <StatusBadge article={article} nextUp={nextUp} />
      </div>
      <h3 className="mt-4 text-xl font-bold leading-snug text-brand-900">{article.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{article.summary}</p>

      {isPublished(article) ? (
        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm">
          <span className="text-slate-500">
            {fmtDate(article.date)} · {readMinutes(article)} min read
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-brand-700 transition group-hover:gap-2">
            Read <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      ) : (
        <div className="mt-5 border-t border-slate-100 pt-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-brand-600">What it will cover</p>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
            {article.covers.map((c) => (
              <li key={c} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" /> {c}
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );

  const cls =
    "group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-card";
  return isPublished(article) ? (
    <Link to={`/resources/insights/${article.slug}`} className={cls}>{body}</Link>
  ) : (
    <article className={cls}>{body}</article>
  );
}

export default function Insights({ onContact }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const published = articles.filter(isPublished).sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  const planned = articles.filter((a) => !isPublished(a));
  const nextUpSlugs = new Set(planned.slice(0, 2).map((a) => a.slug));

  // Featured row: latest published, or the next two to be published
  const featured = published.length ? published.slice(0, 2) : planned.slice(0, 2);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (category !== "All" && a.category !== category) return false;
      if (!q) return true;
      return [a.title, a.summary, a.category, ...(a.covers || [])].join(" ").toLowerCase().includes(q);
    });
  }, [category, query]);

  // Group the planned queue into months of two
  const months = [];
  for (let i = 0; i < articles.length; i += 2) months.push(articles.slice(i, i + 2));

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
            <span className="text-white">Insights &amp; Articles</span>
          </nav>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-brand-200 sm:text-xs">{hero.eyebrow}</p>
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">{hero.title}</h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-brand-50 sm:text-lg">{hero.text}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#library" className="btn-primary">
                  Browse Topics <ArrowRight className="h-4 w-4" />
                </a>
                <a href="#subscribe" className="btn-outline">Get New Articles by Email</a>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-lg">
              <img
                src="/images/resources/insights.svg"
                alt="Illustration of article cards with a featured story and a bookmark"
                className="aspect-[4/3] w-full rounded-3xl border border-white/20 object-cover shadow-float"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured / next up */}
      <section className={section}>
        <div className={container}>
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">{published.length ? "Latest" : "Publishing Next"}</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              {published.length ? "Latest articles" : "The next two articles"}
            </h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {featured.map((a) => (
              <ArticleCard key={a.slug} article={a} nextUp={nextUpSlugs.has(a.slug)} />
            ))}
          </div>
        </div>
      </section>

      {/* Library with filters */}
      <section id="library" className={`${section} scroll-mt-16 bg-gradient-to-b from-brand-50 to-white`}>
        <div className={container}>
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">All Topics</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Browse by topic</h2>
          </div>

          <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              {["All", ...categories].map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  aria-pressed={category === c}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                    category === c
                      ? "border-brand-700 bg-brand-700 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:text-brand-700"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="relative w-full lg:max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <label htmlFor="article-search" className="sr-only">Search articles</label>
              <input
                id="article-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles"
                className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-10 pr-10 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
              />
              {query && (
                <button onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700">
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          <p className="mt-6 text-sm text-slate-500" role="status" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? "article" : "articles"}
          </p>

          {filtered.length ? (
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((a) => (
                <ArticleCard key={a.slug} article={a} nextUp={nextUpSlugs.has(a.slug)} />
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-xl border-2 border-dashed border-slate-300 bg-white p-10 text-center">
              <p className="font-semibold text-slate-700">No articles match your search.</p>
              <button
                onClick={() => {
                  setCategory("All");
                  setQuery("");
                }}
                className="btn-solid mt-4"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Publishing rhythm */}
      <section className={section}>
        <div className={container}>
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">{rhythm.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{rhythm.title}</h2>
            <p className="mt-4 text-slate-600">{rhythm.text}</p>
          </div>
          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {months.map((pair, i) => (
              <li key={i} className="rounded-2xl bg-gradient-to-br from-brand-900 to-brand-700 p-6 text-white">
                <div className="flex items-center gap-2 text-brand-200">
                  <CalendarClock className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-widest">Month {i + 1}</span>
                </div>
                <ul className="mt-4 space-y-4">
                  {pair.map((a) => (
                    <li key={a.slug} className="rounded-xl bg-white/10 p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-brand-200">{a.category}</span>
                        <span className="text-[11px] font-bold uppercase tracking-wider">
                          {isPublished(a) ? "Published" : "Planned"}
                        </span>
                      </div>
                      <p className="mt-1 font-semibold leading-snug">{a.title}</p>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div id="subscribe" className="scroll-mt-16">
        <NewsletterSignup
          source="insights"
          title="New articles, twice a month"
          text="Get each article by email when it's published. No spam, unsubscribe any time."
        />
      </div>

      {/* <CTA onContact={onContact} /> */}
    </>
  );
}
