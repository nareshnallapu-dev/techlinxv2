import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import CTA from "../components/CTA.jsx";
import NewsletterSignup from "../components/NewsletterSignup.jsx";
import { articles } from "../data/insights.js";

const fmtDate = (d) =>
  d ? new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "";

export default function InsightArticle({ onContact }) {
  const { slug } = useParams();
  const article = articles.find((a) => a.slug === slug);

  // Unknown slug, or an article that hasn't been published yet
  if (!article || article.status !== "published") {
    return (
      <section className="px-4 py-24 text-center sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl">
          <p className="eyebrow">{article ? "Coming soon" : "Not found"}</p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            {article ? article.title : "We couldn't find that article"}
          </h1>
          <p className="mt-4 text-slate-600">
            {article
              ? "This article hasn't been published yet. Subscribe below to get it as soon as it is."
              : "It may have moved or may not exist. Browse all topics instead."}
          </p>
          <Link to="/resources/insights" className="btn-solid mt-8">
            <ArrowLeft className="h-4 w-4" /> Back to Insights &amp; Articles
          </Link>
        </div>
        {article && <NewsletterSignup source="insights" title="Be first to read it" />}
      </section>
    );
  }

  const words = article.body.map((b) => b.text || (b.items || []).join(" ")).join(" ").split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  const related = articles
    .filter((a) => a.status === "published" && a.slug !== article.slug)
    .sort((a, b) => (a.category === article.category ? -1 : 0) - (b.category === article.category ? -1 : 0))
    .slice(0, 2);

  return (
    <>
      <section className="bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 px-4 pb-16 pt-14 text-white sm:px-6 lg:px-8 lg:pt-20">
        <div className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-brand-200">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/resources/insights" className="hover:text-white">Insights &amp; Articles</Link>
          </nav>
          <span className="mt-8 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-widest">
            {article.category}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">{article.title}</h1>
          <p className="mt-4 text-sm text-brand-200">
            {fmtDate(article.date)} · {minutes} min read · By Techlinx
          </p>
        </div>
      </section>

      <article className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-lg leading-relaxed text-slate-700">{article.summary}</p>
          <div className="mt-8 space-y-5">
            {article.body.map((b, i) => {
              if (b.type === "h2") return <h2 key={i} className="pt-4 text-2xl font-extrabold tracking-tight text-brand-900">{b.text}</h2>;
              if (b.type === "ul")
                return (
                  <ul key={i} className="space-y-2.5 text-[17px] text-slate-700">
                    {b.items.map((it) => (
                      <li key={it} className="flex gap-3">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" /> {it}
                      </li>
                    ))}
                  </ul>
                );
              return <p key={i} className="text-[17px] leading-relaxed text-slate-700">{b.text}</p>;
            })}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
            <Link to="/resources/insights" className="inline-flex items-center gap-2 font-semibold text-brand-700 hover:text-brand-900">
              <ArrowLeft className="h-4 w-4" /> All articles
            </Link>
            <button onClick={onContact} className="btn-solid">
              Talk to an HR Technology Expert <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-gradient-to-b from-brand-50 to-white px-4 py-14 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-2xl font-extrabold tracking-tight">Keep reading</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {related.map((a) => (
                <Link
                  key={a.slug}
                  to={`/resources/insights/${a.slug}`}
                  className="rounded-xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-card"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-600">{a.category}</span>
                  <h3 className="mt-2 text-lg font-bold text-brand-900">{a.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{a.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <NewsletterSignup source="insights" title="New articles, twice a month" />
      {/* <CTA onContact={onContact} /> */}
    </>
  );
}
