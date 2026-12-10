import { Target, TrendingUp, Users } from "lucide-react";

const pillars = [
  { icon: Target, label: "Platform Expertise" },
  { icon: Users, label: "Hands-on Delivery" },
  { icon: TrendingUp, label: "Long-Term Value" },
];

const kpis = [
  { value: "1,248", label: "Applications" },
  { value: "342", label: "Interviews" },
  { value: "87", label: "Hires" },
];
 

export default function WhyTechlinx() {
  return (
    <section
      id="why-techlinx"
      className="scroll-mt-16 bg-gradient-to-b from-brand-50 to-white px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow !text-brand-800">Why Techlinx</p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            More Than Implementation.
            <br />
            <span className="text-brand-600">A Long-Term HR Technology Partner.</span>
          </h2>
          <p className="mt-5 max-w-xl text-slate-600">
            We combine deep platform expertise, engineering capabilities and delivery excellence to help enterprises transform, optimize and continuously evolve their HR technology ecosystem.
          </p>

          <ul className="mt-8 grid grid-cols-3 divide-x divide-slate-200">
            {pillars.map(({ icon: Icon, label }) => (
              <li key={label} className="px-3 first:pl-0 sm:px-6">
                <Icon className="h-8 w-8 text-brand-600" strokeWidth={1.5} />
                <p className="mt-2 text-sm font-semibold leading-snug">{label}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Dashboard preview card (pure CSS mock) */}
        <div className="relative">
          <div className="absolute -right-3 -top-3 h-24 w-40 rounded-3xl bg-brand-500/30 blur-xl " />
          <div className="relative rounded-3xl bg-gradient-to-br from-slate-200 to-slate-100 p-2 shadow-float sm:p-0 overflow-hidden">
            {/* <div className="rounded-xl bg-white shadow-card">
              <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-300" />
                <span className="ml-3 text-xs font-semibold text-slate-500">Talent Acquisition</span>
              </div>
              <div className="p-4 sm:p-5">
                <div className="grid grid-cols-3 gap-3">
                  {kpis.map((k) => (
                    <div key={k.label} className="rounded-lg border border-slate-100 p-3">
                      <div className="text-xl font-extrabold text-brand-800 sm:text-2xl">{k.value}</div>
                      <div className="text-[11px] text-slate-500">{k.label}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3">
                  <div className="col-span-2 flex h-28 items-end gap-2 rounded-lg border border-slate-100 p-3 sm:h-32">
                    {[35, 50, 42, 68, 58, 80, 72].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-brand-400"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                  <div className="flex items-center justify-center rounded-lg border border-slate-100">
                    <div
                      className="h-16 w-16 rounded-full sm:h-20 sm:w-20"
                      style={{
                        background:
                          "conic-gradient(#1f7ae0 0 65%, #bcd8ff 65% 100%)",
                        mask: "radial-gradient(circle, transparent 52%, #000 53%)",
                        WebkitMask: "radial-gradient(circle, transparent 52%, #000 53%)",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div> */}
            <img src="/images/hr_technology_services_optimized.webp" alt="Solutions Image" />
          </div>
        </div>
      </div>
    </section>
  );
}
