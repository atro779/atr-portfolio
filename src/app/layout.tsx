import type { Metadata } from "next";
import { Cairo, Inter } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic"],
  variable: "--font-cairo",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ATR | AI, Software & Cybersecurity",
  description:
    "مساحة تقنية شخصية تعرض مشاريع وتجارب في الذكاء الاصطناعي والبرمجة والأمن السيبراني، مع مختبر تفاعلي لاستكشاف بنية الأنظمة.",
  applicationName: "ATR Digital Systems Lab",
  keywords: ["ATR", "Artificial Intelligence", "Software Development", "Cybersecurity", "Automation"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={[cairo.variable, inter.variable, "font-sans"].join(" ")}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
