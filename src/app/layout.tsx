import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "بحار الشرق للتسويق والإعلان",
  description:
    "وكالة بحار الشرق للتسويق والإعلان — نصنع علامات تجارية تُبحر نحو النجاح عبر استراتيجيات تسويقية، هوية بصرية، وإعلانات رقمية مبنية على الإبداع والنتائج.",
  keywords: [
    "بحار الشرق",
    "تسويق رقمي",
    "وكالة إعلانات",
    "هوية بصرية",
    "إدارة سوشيال ميديا",
    "تصميم مواقع",
  ],
  openGraph: {
    title: "بحار الشرق للتسويق والإعلان",
    description:
      "نصنع علامات تجارية تُبحر نحو النجاح عبر استراتيجيات تسويقية وإبداع بصري مدروس.",
    locale: "ar_SA",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} scroll-smooth`}>
      <body className="bg-navy-950 text-foreground antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
