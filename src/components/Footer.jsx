import { Mail, MapPin } from "lucide-react";
import { LogoWhite } from "./Navbar.jsx";
import LinkedInFollow from "./LinkedInFollow.jsx";
import { site } from "../data/site.js";
import {Link} from "react-router-dom"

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

export default function Footer() {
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
          <Link target="_blank" to={site.phenomPartner.location}>
            <img
              src={site.phenomPartner.logo}
              alt={site.phenomPartner.alt}
              href={site.phenomPartner.location}
              className="h-12 w-auto sm:h-14"
              draggable="false"
            />
          </Link>
        </div>
      </div>
      {/* Main footer */}
      <div className="bg-gradient-to-br from-brand-900 via-brand-700 to-brand-600 px-4 pb-6 pt-12 text-sm text-brand-200 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-start justify-between gap-6">
            <div className="flex min-w-0 flex-1 flex-col gap-6 md:flex-row md:gap-10">
              {/* Logo + about */}
              <div className="max-w-md">
                <LogoWhite light />
                <p className="mt-4 leading-relaxed text-brand-100">{site.about}</p>
              </div>

              {/* Address + email, beside the logo and about */}
              <ul className="space-y-2.5 md:border-l md:border-white/15 md:pl-10">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="max-w-sm leading-relaxed text-brand-100 transition hover:text-white"
                  >
                    {site.address}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-brand-300" />
                  <a href={`mailto:${site.email}`} className="font-medium text-brand-100 transition hover:text-white">
                    {site.email}
                  </a>
                </li>
              </ul>
            </div>

            <a
              href={site.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${site.name} on LinkedIn`}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition hover:bg-white hover:text-[#0a66c2]"
            >
              <LinkedInMark className="h-5 w-5" />
            </a>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
            <p>© {new Date().getFullYear()} TechLinx IT Services pvt ltd. All rights reserved.</p>
            <div className="flex gap-5">
              <a href="javascript:void(0)" className="hover:text-white">Privacy</a>
              <a href="javascript:void(0)" className="hover:text-white">Terms</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
