import { useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";

const links = [
  { label: "Solutions", href: "#solutions", dropdown: false },
  { label: "Managed Services", href: "#solutions", dropdown: false },
  { label: "Resources", href: "#outcomes", dropdown: true },
  { label: "About Us", href: "#why-techlinx" },
];

export function Logo({ light = false }) {
  return (
    <a href="#top" className="flex items-center" aria-label="Techlinx home">
      <img className="w-40" src="/images/Techlinx-logo.jpg" alt="Company Logo" srcset="" />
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

export default function Navbar({ onContact }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="flex items-center gap-1 text-sm font-medium text-ink transition hover:text-brand-600"
            >
              {l.label}
              {l.dropdown && <ChevronDown className="h-4 w-4" />}
            </a>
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
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-100 bg-white px-4 pb-4 lg:hidden">
          <nav className="flex flex-col py-2" aria-label="Mobile">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-3 text-sm font-medium text-ink hover:bg-slate-50"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <button
            onClick={() => {
              setOpen(false);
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
