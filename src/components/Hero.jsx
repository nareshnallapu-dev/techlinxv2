import { ArrowRight, BadgeCheck } from "lucide-react";
import PhenomMark from "./PhenomMark.jsx";

export default function Hero({ onContact }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[url('/images/heroBg.webp')] bg-cover bg-center bg-no-repeat pb-28 pt-14 text-white sm:pb-32 lg:pb-36 lg:pt-16"
    >
    <div className="absolute inset-0 bg-gradient-to-t from-brand-900/90 to-transparent" />
      {/* decorative glow */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-400/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-4 lg:grid-cols-1 lg:px-4">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-brand-200 sm:text-xs">
            HR Technology Consulting &amp; Services
          </p>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Making HR Technology{" "} <br/>
            <span className="relative inline-block">
              Work Better.
              <svg
                className="absolute -bottom-2 left-0 h-3 w-full text-brand-300"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8 C 50 2, 120 2, 198 6"
                  stroke="currentColor"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="mt-7 max-w-3xl text-base leading-relaxed text-brand-50 sm:text-lg">
            We help enterprises transform, integrate, optimize and manage their HR technology ecosystems through expert engineering, consulting and managed services.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button onClick={onContact} className="btn-primary">
              Talk to an HR Technology Expert <ArrowRight className="h-4 w-4" />
            </button>
            <a href="#solutions" className="btn-outline">
              Explore Our Solutions
            </a>
          </div>
        </div>

        {/* Hero visual: drop your photo at public/images/hero.jpg */}
        {/* <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div
            className="relative aspect-[4/4.2] overflow-hidden rounded-[2.5rem] bg-brand-700/40 bg-cover bg-center shadow-float lg:rounded-bl-[6rem] lg:rounded-tl-[6rem]"
            style={{ backgroundImage: "url('/images/heroImage.png')" }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-brand-900/40 to-transparent" />
          </div>
          <div className="absolute left-2 top-4 flex items-center gap-3 rounded-xl border border-white/30 bg-brand-900/70 px-4 py-3 backdrop-blur sm:left-0 lg:-left-6">
            <PhenomMark className="h-7 w-7 text-brand-200" />
            <div className="text-sm font-medium leading-tight">
              Phenom
              <br />
              Specialist
            </div>
            <BadgeCheck className="h-5 w-5 text-white" />
          </div>
        </div> */}

      </div>

    </section>
  );
}

