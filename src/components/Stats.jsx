import { CalendarDays, Globe, Users } from "lucide-react";

const stats = [
  { icon: CalendarDays, value: "12+", tagline: "Years of Experience", label: "Deep expertise across the HR technology ecosystem." },
  { icon: Users, value: "200+", tagline: "Projects Delivered", label: "Enterprise implementations and transformations" },
  { icon: Globe, value: "Global Presence", tagline: "", label: "Delivery capabilities across international markets" },
];

export default function Stats() {
  return (
    <div className="relative z-10 mx-auto -mt-16 max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="grid gap-6 rounded-2xl bg-white p-6 shadow-float sm:grid-cols-3 sm:gap-0 sm:p-8">
        {stats.map(({ icon: Icon, value, tagline, label }, i) => (
          <div
            key={value}
            className={`flex items-center gap-4 sm:px-6 ${
              i > 0 ? "sm:border-l sm:border-slate-200" : ""
            }`}
          >
            <Icon className="h-10 w-10 shrink-0 text-brand-600" strokeWidth={1.5} />
            <div>
              <div className="text-3xl font-extrabold leading-none text-brand-800">{value}</div>
              <div className="mt-1 text-1xl font-extrabold leading-none text-brand-800">{tagline}</div>
              <div className="mt-2 text-sm text-slate-600">{label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
