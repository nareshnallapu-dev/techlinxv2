import { Layers, Rocket, Settings, Users } from "lucide-react";

const outcomes = [
  { icon: Rocket, line1: "Faster", line2: "Time-to-Hire" },
  { icon: Users, line1: "Enhanced", line2: "Candidate Experience" },
  { icon: Settings, line1: "Improved", line2: "Platform Adoption" },
  { icon: Layers, line1: "Greater", line2: "Operational Efficiency" },
];

export default function Outcomes() {
  return (
    <section id="outcomes" className="scroll-mt-16 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 lg:flex-row lg:gap-10">
        <p className="eyebrow !text-brand-800 shrink-0">Customer Outcomes</p>
        <ul className="grid w-full grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-slate-200">
          {outcomes.map(({ icon: Icon, line1, line2 }) => (
            <li key={line2} className="flex items-center gap-3 lg:px-6">
              <Icon className="h-9 w-9 shrink-0 text-brand-600" strokeWidth={1.5} />
              <div className="text-sm leading-snug">
                <span className="block text-slate-500">{line1}</span>
                <span className="block font-medium">{line2}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
