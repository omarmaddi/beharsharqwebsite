import { Star } from "lucide-react";
import { Reveal } from "./Reveal";

const TESTIMONIALS = [
  {
    name: "سارة العتيبي",
    role: "مديرة تسويق، متجر إلكتروني",
    quote:
      "خلال ثلاثة أشهر فقط ضاعف فريق بحار الشرق مبيعاتنا عبر الإنترنت. تخطيط دقيق وتنفيذ سريع.",
  },
  {
    name: "خالد المطيري",
    role: "مؤسس، سلسلة مطاعم",
    quote:
      "الهوية البصرية التي صمموها غيّرت شكل حضورنا بالكامل. تعامل احترافي من أول يوم حتى التسليم.",
  },
  {
    name: "منى الحربي",
    role: "مديرة عيادة طبية",
    quote:
      "إدارة السوشيال ميديا كانت نقطة تحول حقيقية لنا، تفاعل ملحوظ وحجوزات أعلى شهرياً.",
  },
  {
    name: "عبدالله الشمري",
    role: "شريك، شركة عقارية",
    quote:
      "فريق يفهم السوق ويترجم الأهداف إلى نتائج ملموسة. أنصح بهم لأي مشروع جاد.",
  },
];

const LOOP = [...TESTIMONIALS, ...TESTIMONIALS];

export function Testimonials() {
  return (
    <section id="testimonials" className="relative bg-navy-900/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">
            آراء العملاء
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-foreground sm:text-4xl">
            ثقة نبنيها بالنتائج
          </h2>
          <p className="mt-4 text-muted">
            نماذج توضيحية لصيغة الشهادات — ستُستبدل بآراء عملائنا الفعليين.
          </p>
        </Reveal>
      </div>

      <div className="group relative mt-16 overflow-hidden [mask-image:linear-gradient(to_left,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-5 group-hover:[animation-play-state:paused]">
          {LOOP.map((t, i) => (
            <div
              key={`${t.name}-${i}`}
              className="glass w-[320px] shrink-0 rounded-2xl p-6"
            >
              <div className="flex gap-1 text-gold-400">
                {Array.from({ length: 5 }).map((_, starIdx) => (
                  <Star key={starIdx} size={14} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p className="mt-4 text-sm leading-7 text-muted">
                «{t.quote}»
              </p>
              <div className="mt-5 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gold-500/15 text-sm font-bold text-gold-300">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">
                    {t.name}
                  </div>
                  <div className="text-xs text-muted-2">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
