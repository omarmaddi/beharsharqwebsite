import { Award, Briefcase, Smile, Users } from "lucide-react";
import { Counter } from "./Counter";
import { Reveal } from "./Reveal";

const STATS = [
  { icon: Briefcase, value: 150, suffix: "+", label: "مشروع منجز" },
  { icon: Smile, value: 90, suffix: "%", label: "رضا العملاء" },
  { icon: Users, value: 40, suffix: "+", label: "علامة تجارية نديرها" },
  { icon: Award, value: 8, suffix: "", label: "سنوات خبرة" },
];

export function Stats() {
  return (
    <section className="relative border-y border-border-soft bg-navy-900/60">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 sm:gap-6">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08} className="text-center">
              <stat.icon className="mx-auto mb-3 text-gold-400" size={22} />
              <div className="text-3xl font-extrabold text-foreground sm:text-4xl">
                <Counter to={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-1 text-sm text-muted">{stat.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
