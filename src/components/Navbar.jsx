import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";

// Edit this list to change the menu. Items with `children` get a dropdown.
// Point each child's `href` to a real page/route when those pages exist.
const links = [
  {
    label: "Solutions",
    href: "#solutions",
    children: [
      { label: "Implementation & Transformation", desc: "End-to-end HR technology at enterprise scale", href: "/solutions/enterprise-solutions" },
      { label: "Integration Engineering", desc: "Connect and support your HR tech ecosystem", href: "/solutions/enterprise-integrations" },
      { label: "Enterprise HR Technology", desc: "Connect your HR tech ecosystem", href: "/solutions/enterprise-solutions#ecosystem" },
      // { label: "Integration Engineering", desc: "Connect and support your HR tech ecosystem", href: "/solutions/enterprise-integrations" },
      { label: "AI & Automation", desc: "Phenom AI and HR process automation", href: "/solutions/ai-automation" },
    ],
  },
  {
    label: "Services",
    href: "#solutions",
    children: [
      { label: "Phenom Admin Services", desc: "Dedicated admin team, day-to-day ownership", href: "/managed-services/admin-services"},
      { label: "Collaborative HR Technology Services", desc: "A Stronger HR Technology Team. Working Together", href: "/managed-services/collaborative-managed-services" },
      { label: "Delivery Excellence & Quality Assurance", desc: "Testing and release assurance for HR technology", href: "/solutions/qa-engineering" },
      // { label: "Application Support", desc: "Ongoing issue resolution", href: "javascript:(void)" },
      // { label: "Platform Optimization", desc: "Continuous platform improvement", href: "javascript:(void)" },
    ],
  },
  // {
  //   label: "Resources",
  //   href: "#outcomes",
  //   children: [
  //     { label: "Case Studies", desc: "Project stories with verified outcomes", href: "/resources/case-studies" },
  //     { label: "Insights and Articles", desc: "Practical HR technology perspectives", href: "/resources/insights" },
  //     { label: "FAQs", desc: "Best practices & playbooks", href: "/resources/faqs" },
  //   ],
  // },
  { label: "Partners", href: "/partners" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "javascript:void(0)" },
];

export function Logo({ light = false }) {
  return (
    <a href="/" className="flex items-center" aria-label="Techlinx home">
      <img className="w-40" src="/images/tlx-logo5.svg" alt="Company Logo" srcset="" />
      {/* <span
        className={`text-[28px] font-extrabold italic tracking-tight ${
          light ? "text-white" : "text-brand-700"
        }`}
      >
        Tech<span className={light ? "text-brand-300" : "text-brand-500"}>linx</span>
      </span> */}
    </a>
  );
}
export function LogoWhite({ light = false }) {
  return (
    <a href="/" className="flex items-center" aria-label="Techlinx home">
      <img className="w-40" src="/images/tlx-logo-white.png" alt="Company Logo" srcset="" />
    </a>
  );
}

function DesktopItem({ item, isOpen, setOpen }) {
  if (!item.children) {
    return (
      <a href={item.href} className="text-sm font-medium text-ink transition hover:text-brand-600">
        {item.label}
      </a>
    );
  }
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(item.label)}
      onMouseLeave={() => setOpen(null)}
    >
      <button
        type="button"
        onClick={() => setOpen(isOpen ? null : item.label)}
        aria-haspopup="true"
        aria-expanded={isOpen}
        className={`flex items-center gap-1 text-sm font-medium transition hover:text-brand-600 ${
          isOpen ? "text-brand-600" : "text-ink"
        }`}
      >
        {item.label}
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-4">
          <ul className="overflow-hidden rounded-xl border border-slate-100 bg-white p-2 shadow-float">
            {item.children.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  onClick={() => setOpen(null)}
                  className="block rounded-lg px-3 py-2.5 transition hover:bg-brand-50"
                >
                  <span className="block text-sm font-semibold text-brand-900">{c.label}</span>
                  <span className="block text-xs text-slate-500">{c.desc}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function Navbar({ onContact }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null); // desktop dropdown
  const [openSection, setOpenSection] = useState(null); // mobile accordion
  const navRef = useRef(null);

  // Close desktop dropdown on outside click or Escape
  useEffect(() => {
    const onDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenMenu(null);
    };
    const onKey = (e) => e.key === "Escape" && setOpenMenu(null);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Compact the header once the page is scrolled
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMobile = () => {
    setMobileOpen(false);
    setOpenSection(null);
  };

  return (
    <header className={`sm:px-6 px-4 lg:px-8 sticky top-0 z-40 border-b backdrop-blur transition-all duration-300 ${
        scrolled
          ? "border-slate-200 bg-white/90 shadow-md"
          : "border-slate-100 bg-white/95 shadow-none"
      }`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between ">
        <Logo />

        <nav ref={navRef} className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {links.map((l) => (
            <DesktopItem key={l.label} item={l} isOpen={openMenu === l.label} setOpen={setOpenMenu} />
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={onContact}
            className="hidden items-center gap-2 rounded-md bg-brand-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-900 sm:inline-flex"
          >
            Contact Us <ArrowRight className="h-4 w-4" />
          </button>
          <button
            className="rounded-md p-2 text-ink hover:bg-slate-100 lg:hidden"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-slate-100 bg-white px-4 pb-4 lg:hidden">
          <nav className="flex flex-col py-2" aria-label="Mobile">
            {links.map((l) =>
              l.children ? (
                <div key={l.label}>
                  <button
                    type="button"
                    onClick={() => setOpenSection(openSection === l.label ? null : l.label)}
                    aria-expanded={openSection === l.label}
                    className="flex w-full items-center justify-between rounded-md px-2 py-3 text-sm font-medium text-ink hover:bg-slate-50"
                  >
                    {l.label}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        openSection === l.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openSection === l.label && (
                    <ul className="mb-2 ml-2 border-l border-brand-100 pl-3">
                      {l.children.map((c) => (
                        <li key={c.label}>
                          <a
                            href={c.href}
                            onClick={closeMobile}
                            className="block rounded-md px-2 py-2.5 text-sm text-slate-700 hover:bg-brand-50 hover:text-brand-800"
                          >
                            {c.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={closeMobile}
                  className="rounded-md px-2 py-3 text-sm font-medium text-ink hover:bg-slate-50"
                >
                  {l.label}
                </a>
              )
            )}
          </nav>
          <button
            onClick={() => {
              closeMobile();
              onContact();
            }}
            className="btn-solid w-full"
          >
            Contact Us <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </header>
  );
}
