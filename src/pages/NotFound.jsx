import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Compass, Home as HomeIcon, Mail } from "lucide-react";

const links = [
  { label: "About Us", href: "/about", desc: "Who we are and how we work" },
  { label: "Enterprise Solutions", href: "/solutions/enterprise-solutions", desc: "Phenom implementation and rollout" },
  { label: "Enterprise Integrations", href: "/solutions/enterprise-integrations", desc: "Connect your HR technology ecosystem" },
  { label: "AI & Automation", href: "/solutions/ai-automation", desc: "Intelligent HR workflows" },
  { label: "Delivery Excellence & Quality Engineering", href: "/solutions/qa-engineering", desc: "Release assurance and testing" },
  { label: "Phenom Admin Services", href: "/managed-services/admin-services", desc: "Project stories" },
  { label: "Collaborative HR Technology Services", href: "/managed-services/collaborative-managed-services", desc: "Practical HR technology guidance" },
];

export default function NotFound({ onContact }) {
  const { pathname } = useLocation();

  useEffect(() => {
    const prev = document.title;
    document.title = "Page not found | Techlinx";
    return () => {
      document.title = prev;
    };
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      {/* soft decorative blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 -z-10 h-72 w-72 rounded-full bg-brand-100/70 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-40 -z-10 h-72 w-72 rounded-full bg-brand-200/50 blur-3xl" />

      <div className="mx-auto max-w-3xl text-center">
        <span className="eyebrow">Error 404</span>

        <div className="relative mx-auto mt-4 flex items-center justify-center gap-2 sm:gap-4" aria-hidden="true">
          <span className="text-8xl font-extrabold leading-none tracking-tight text-brand-900 sm:text-[10rem]">4</span>
          <span className="grid h-20 w-20 place-items-center rounded-full bg-brand-600 text-white shadow-float sm:h-36 sm:w-36">
            <Compass className="h-10 w-10 sm:h-20 sm:w-20" strokeWidth={1.5} />
          </span>
          <span className="text-8xl font-extrabold leading-none tracking-tight text-brand-900 sm:text-[10rem]">4</span>
        </div>

        <h1 className="mt-6 text-3xl font-bold text-ink sm:text-4xl">We can't find that page.</h1>
        <p className="mx-auto mt-3 max-w-xl text-slate-600">
          The page you were looking for may have moved, been renamed, or never existed. Check the address, or use one of the links below.
        </p>
        <p className="mx-auto mt-3 max-w-full break-all text-center rounded-md bg-slate-100 px-3 py-1.5 font-mono text-xs text-slate-500 sm:inline-block">
          {pathname}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/" className="btn-solid">
            <HomeIcon className="h-4 w-4" /> Back to home
          </Link>
          <button type="button" onClick={onContact} className="inline-flex items-center justify-center gap-2 rounded-md border border-brand-300 bg-white px-5 py-3 text-sm font-semibold text-brand-800 transition hover:bg-brand-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400">
            <Mail className="h-4 w-4" /> Contact us
          </button>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-5xl">
        <h2 className="text-center text-sm font-semibold uppercase tracking-wider text-slate-500">Popular pages</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                to={l.href}
                className="group flex h-full items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-card transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-float"
              >
                <span>
                  <span className="block font-semibold text-ink">{l.label}</span>
                  <span className="mt-0.5 block text-sm text-slate-500">{l.desc}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-brand-600 transition group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
