"use client";

import { LanguageProvider } from "@/contexts/LanguageContext";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PortfolioExperience from "@/components/PortfolioExperience";
import ContactHub from "@/components/ContactHub";
import ChatWidget from "@/components/ChatWidget";

export default function Home() {
  return (
    <LanguageProvider>
      <main className="relative min-h-screen overflow-hidden bg-[#070912] text-white selection:bg-cyan-300/25 selection:text-white">
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <div className="absolute -top-48 left-[-10rem] h-[32rem] w-[32rem] rounded-full bg-cyan-500/[0.09] blur-[120px]" />
          <div className="absolute right-[-12rem] top-[28rem] h-[34rem] w-[34rem] rounded-full bg-fuchsia-500/[0.08] blur-[130px]" />
          <div className="absolute bottom-[-12rem] left-1/3 h-[30rem] w-[30rem] rounded-full bg-indigo-500/[0.08] blur-[130px]" />
          <div className="absolute inset-0 opacity-[0.13] [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:64px_64px]" />
        </div>
        <div className="relative z-10">
          <Navbar />
          <Hero />
          <PortfolioExperience />
          <ContactHub />
          <footer className="border-t border-white/[0.07] px-4 py-8">
            <div className="mx-auto flex max-w-6xl flex-col gap-2 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
              <span>ATR / Digital Systems Lab</span>
              <span>مبني للتجربة والتطوير — وليس لعرض أرقام غير موثقة.</span>
            </div>
          </footer>
        </div>
        <ChatWidget />
      </main>
    </LanguageProvider>
  );
}
