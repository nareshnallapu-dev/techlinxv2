import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, BarChart3, Check, ChevronDown, Headset, Lock, Network, ShieldCheck, Sparkles } from "lucide-react";
import PhenomMark from "./PhenomMark.jsx";
import { solutions } from "../data/enterprise.js";

const icons = {
  phenom: PhenomMark,
  network: Network,
  sparkles: Sparkles,
  shield: ShieldCheck,
  headset: Headset,
  chart: BarChart3,
  lock: Lock,
};

// Height of the sticky site header once scrolled (h-14 = 56px).
const HEADER = 56;
// Scroll distance (in viewport heights) allotted to each slide.
const VH_PER_SLIDE = 60;

function SolutionBlock({ s, flip, onContact, fit }) {
  const Icon = icons[s.icon];
  const [imgFailed, setImgFailed] = useState(false);
  return (
    <div className="grid w-full items-center gap-5 lg:grid-cols-2 lg:gap-16">
      <div className={flip ? "lg:order-2" : ""}>
        <div
          className={`relative flex items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-brand-900 via-brand-700 to-brand-500 shadow-float ${
            fit ? "aspect-[16/9] sm:aspect-auto sm:h-48 lg:aspect-[4/3] lg:h-auto lg:max-h-[52vh]" : "aspect-[4/3]"
          }`}
        >
          <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
          {s.image && !imgFailed ? (
            <img
              src={s.image}
              alt={`${s.title} illustration`}
              onError={() => setImgFailed(true)}
              draggable="false"
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <Icon className={`text-white/90 ${fit ? "h-14 w-14 sm:h-20 sm:w-20 lg:h-36 lg:w-36" : "h-32 w-32 sm:h-40 sm:w-40"}`} strokeWidth={1} />
          )}
        </div>
      </div>
      <div className={flip ? "lg:order-1" : ""}>
        <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-bold tracking-widest text-brand-700">
          {s.tag}
        </span>
        <h3 className="mt-3 text-xl font-extrabold leading-tight tracking-tight text-brand-900 sm:text-2xl lg:mt-4 lg:text-3xl">
          {s.title}
        </h3>
        <p className="mt-2 text-sm text-slate-600 sm:text-base lg:mt-4">{s.text}</p>
        <ul className="mt-4 space-y-2 lg:mt-5 lg:space-y-3">
          {s.points.map((p) => (
            <li key={p} className="flex gap-3 text-sm text-ink">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
              {p}
            </li>
          ))}
        </ul>
        <button onClick={onContact} className="btn-solid mt-5 lg:mt-7">
          {s.cta} <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export default function SolutionsSlider({ onContact }) {
  const N = solutions.length;
  const wrapRef = useRef(null);
  const stickyRef = useRef(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(true);

  // Fall back to a plain list only on very short screens.
  useEffect(() => {
    const check = () => setPinned(window.innerHeight >= 560);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Map scroll position inside the tall wrapper to the active slide.
  useEffect(() => {
    if (!pinned) return;
    let raf;
    const calc = () => {
      const wrap = wrapRef.current;
      const st = stickyRef.current;
      if (!wrap || !st) return;
      const top = wrap.getBoundingClientRect().top;
      const total = wrap.offsetHeight - st.offsetHeight;
      const p = Math.min(Math.max((HEADER - top) / total, 0), 0.9999);
      setActive(Math.floor(p * N));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(calc);
    };
    calc();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pinned, N]);

  const goTo = useCallback(
    (i) => {
      const wrap = wrapRef.current;
      const st = stickyRef.current;
      if (!wrap || !st) return;
      const absTop = wrap.getBoundingClientRect().top + window.scrollY;
      const total = wrap.offsetHeight - st.offsetHeight;
      window.scrollTo({ top: absTop - HEADER + ((i + 0.5) * total) / N, behavior: "smooth" });
    },
    [N]
  );

  if (!pinned) {
    return (
      <div className="mt-14 space-y-16 lg:space-y-24">
        {solutions.map((s, i) => (
          <SolutionBlock key={s.tag} s={s} flip={i % 1 === 1} onContact={onContact} />
        ))}
      </div>
    );
  }

  return (
    <div
      ref={wrapRef}
      className="relative mt-8"
      style={{ height: `calc(100vh - ${HEADER}px + ${N * VH_PER_SLIDE}vh)` }}
    >
      <div
        ref={stickyRef}
        className="sticky overflow-hidden"
        style={{ top: HEADER, height: `calc(100vh - ${HEADER}px)` }}
      >
        {/* counter */}
        <div className="absolute left-0 top-2 z-10 flex items-baseline gap-2 text-brand-800">
          <span className="text-2xl font-extrabold tabular-nums">{String(active + 1).padStart(2, "0")}</span>
          <span className="text-sm text-brand-400">/ {String(N).padStart(2, "0")}</span>
        </div>

        {/* vertical progress rail */}
        <div className="absolute right-0 top-1/2 z-10 flex -translate-y-1/2 flex-col items-center gap-3" role="tablist" aria-label="Solutions">
          {solutions.map((s, i) => (
            <button
              key={s.tag}
              role="tab"
              aria-selected={i === active}
              aria-label={`Go to ${s.tag}`}
              onClick={() => goTo(i)}
              className={`w-2.5 rounded-full transition-all duration-300 ${
                i === active ? "h-8 bg-brand-600" : "h-2.5 bg-brand-200 hover:bg-brand-400"
              }`}
            />
          ))}
        </div>

        {/* slides */}
        {solutions.map((s, i) => {
          const state = i === active ? "current" : i < active ? "past" : "next";
          return (
            <div
              key={s.tag}
              aria-hidden={state !== "current"}
              className={`absolute inset-0 flex items-center pr-8 transition-all duration-700 ease-out motion-reduce:transition-none sm:pr-10 ${
                state === "current"
                  ? "visible translate-y-0 opacity-100"
                  : state === "past"
                  ? "invisible -translate-y-24 opacity-0"
                  : "invisible translate-y-24 opacity-0"
              }`}
            >
              <SolutionBlock s={s} flip={i % 1 === 1} onContact={onContact} fit />
            </div>
          );
        })}

        {/* scroll hint */}
        <div
          className={`pointer-events-none absolute bottom-1 left-1/2 flex -translate-x-1/2 items-center gap-1 text-xs font-medium text-brand-500 transition-opacity duration-300 ${
            active === N - 1 ? "opacity-0" : "opacity-100"
          }`}
        >
          Keep scrolling <ChevronDown className="h-4 w-4 animate-bounce" />
        </div>
      </div>
    </div>
  );
}
