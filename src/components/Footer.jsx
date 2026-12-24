import { Link } from "react-router-dom";
import { Mail, MapPin } from "lucide-react";
import { LogoWhite } from "./Navbar.jsx";
import LinkedInFollow from "./LinkedInFollow.jsx";
import { site } from "../data/site.js";

// LinkedIn "in" square mark (inline so it needs no extra package)
function LinkedInMark({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" />
    </svg>
  );
}

// LinkedIn-style "Follow" button with optional follower count.
function FollowButton() {
  const { url, followers } = site.linkedin;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Follow ${site.name} on LinkedIn`}
      className="inline-block w-[98px] text-center font-sans transition hover:opacity-90"
    >
      <span className={`flex h-7 items-stretch overflow-hidden bg-[#0a66c2] text-white ${followers != null ? "rounded-t-[3px]" : "rounded-[3px]"}`}>
        <span className="flex w-8 items-center justify-center border-r border-white/40 text-[15px] font-extrabold leading-none">
          in
        </span>
        <span className="flex flex-1 items-center justify-center text-[15px] font-medium">Follow</span>
      </span>
      {followers != null && (
        <span className="block rounded-b-[3px] border border-t-0 border-slate-300 bg-white py-1 text-sm leading-none text-slate-600">
          {followers}
        </span>
      )}
    </a>
  );
}

const columns = [
  {
    title: "Company",
    links: [
      { label: "About Techlinx", href: "/about" },
      // { label: "Our Approach", href: "/about#approach" },
      { label: "Partners", href: "/partners" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", action: "contact" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Implementation & Transformation", href: "/solutions/enterprise-solutions" },
      { label: "Integration Engineering", href: "/solutions/enterprise-integrations" },
            { label: "Enterprise HR Technology", desc: "Connect your HR tech ecosystem", href: "/solutions/enterprise-solutions#ecosystem" },
      { label: "AI & Automation", href: "/solutions/ai-automation" },
    ],
  },
  {
    title: "Services",
    links: [
      // { label: "HR Technology", href: "/#solutions" },
      { label: "Phenom Admin Services", href: "/managed-services/admin-services" },
      { label: "Collaborative HR Tech Services", href: "/managed-services/collaborative-managed-services" },
      { label: "Delivery Excellence & Quality Assurance", href: "/solutions/qa-engineering" },
    ],
  },
];

export default function Footer({ onContact }) {
  return (
    <footer>
      {/* Partner strip: LinkedIn follow (left) and Phenom certified partner (right) */}
      <div className="border-t border-slate-200 bg-white px-4 py-5 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">
          <LinkedInFollow
            companyId={site.linkedin.companyId}
            counter="bottom"
            fallback={<FollowButton />}
          />
          <Link to={"https://www.phenom.com/marketplace/partners/techlinx"} target="_blank">
          <img
            src={site.phenomPartner.logo}
            alt={site.phenomPartner.alt}
            className="h-12 w-auto sm:h-14"
            draggable="false"
          /></Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="bg-gradient-to-br from-brand-900 via-brand-700 to-brand-600 px-4 pb-6 pt-12 text-sm text-brand-200 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Brand + about */}
            <div className="sm:col-span-2 lg:col-span-4">
              <LogoWhite light />
              <p className="mt-4 max-w-sm leading-relaxed text-brand-200">{site.about}</p>
            </div>

            {/* Link columns */}
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title} className="lg:col-span-2">
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">{col.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {l.action === "contact" ? (
                        <button type="button" onClick={onContact} className="text-left transition hover:text-white">
                          {l.label}
                        </button>
                      ) : (
                        <Link to={l.href} className="transition hover:text-white">{l.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            {/* Connect */}
            <div className="sm:col-span-2 lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">Connect</h3>
              <ul className="mt-4 space-y-3">
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-brand-300" />
                  <a href={`mailto:${site.email}`} className="break-all font-medium text-brand-100 transition hover:text-white">
                    {site.email}
                  </a>
                </li>
                {/* <li className="flex items-center gap-3">
                  <LinkedInMark className="h-4 w-4 shrink-0 text-brand-300" />
                  <a href={site.linkedin.url} target="_blank" rel="noopener noreferrer" className="text-brand-100 transition hover:text-white">
                    LinkedIn
                  </a>
                </li> */}
                {/* <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="leading-relaxed text-brand-100 transition hover:text-white"
                  >
                    {site.address}
                  </a>
                </li> */}
              </ul>
            </div>
          </div>

          <div className="mt-10 grid items-center gap-4 border-t border-white/10 pt-6 text-center sm:grid-cols-3">
            <p className="sm:text-left">© {new Date().getFullYear()} Techlinx IT Services Pvt Ltd. All rights reserved.</p>
            <a
              href={site.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${site.name} on LinkedIn`}
              className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition hover:bg-white hover:text-[#0a66c2] sm:order-none"
            >
              <LinkedInMark className="h-4 w-4" />
            </a>
            <div className="flex items-center justify-center gap-5 sm:justify-end">
              <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
              <Link to="/terms-of-use" className="hover:text-white">Terms of Use</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
