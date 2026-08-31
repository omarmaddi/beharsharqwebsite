import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { InstagramIcon, LinkedInIcon, TikTokIcon, XIcon } from "./SocialIcons";

const COLUMNS = [
  {
    title: "الشركة",
    links: [
      { href: "#home", label: "الرئيسية" },
      { href: "#work", label: "أعمالنا" },
      { href: "#process", label: "منهجيتنا" },
      { href: "#testimonials", label: "آراء العملاء" },
    ],
  },
  {
    title: "الخدمات",
    links: [
      { href: "#services", label: "التسويق الرقمي" },
      { href: "#services", label: "الهوية البصرية" },
      { href: "#services", label: "إدارة السوشيال ميديا" },
      { href: "#services", label: "الإعلانات الممولة" },
    ],
  },
];

const SOCIALS = [
  { icon: InstagramIcon, href: "#", label: "Instagram" },
  { icon: XIcon, href: "#", label: "X" },
  { icon: LinkedInIcon, href: "#", label: "LinkedIn" },
  { icon: TikTokIcon, href: "#", label: "TikTok" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border-soft bg-navy-950">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-7 text-muted">
              وكالة تسويق وإعلان تُبحر بعلامتك التجارية نحو جمهورها الصحيح
              بإبداع مدروس ونتائج قابلة للقياس.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-border-soft text-muted transition-colors hover:border-gold-500/50 hover:text-gold-400"
                >
                  <social.icon />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-bold text-foreground">
                {col.title}
              </h4>
              <ul className="mt-5 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="cursor-pointer text-sm text-muted transition-colors hover:text-gold-400"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="text-sm font-bold text-foreground">تواصل معنا</h4>
            <ul className="mt-5 flex flex-col gap-3 text-sm text-muted">
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="text-gold-400" />
                info@beharsharq.com
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="text-gold-400" />
                +966 5X XXX XXXX
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin size={15} className="text-gold-400" />
                المملكة العربية السعودية
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border-soft pt-8 text-xs text-muted-2 sm:flex-row">
          <span>© {new Date().getFullYear()} بحار الشرق للتسويق والإعلان. جميع الحقوق محفوظة.</span>
          <span>صُنع بإبداع وشغف</span>
        </div>
      </div>
    </footer>
  );
}
