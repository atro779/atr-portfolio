"use client";

import { LanguageProvider } from "@/contexts/LanguageContext";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutMe from "@/components/AboutMe";
import ProofGallery from "@/components/ProofGallery";
import HowIHelp from "@/components/HowIHelp";
import Workflow from "@/components/Workflow";
import DigitalTwin from "@/components/DigitalTwin";
import ContactHub from "@/components/ContactHub";
import ChatWidget from "@/components/ChatWidget";
import { SITE } from "@/config/site";

export default function Home() {
  return (
    <LanguageProvider>
      <main className="relative min-h-screen text-white overflow-hidden">
        {/* Fixed Video Background */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="fixed inset-0 w-full h-full object-cover z-0"
        >
          <source src={SITE.heroVideoSrc} type="video/mp4" />
        </video>

        {/* Subtle dark-frosted overlay */}
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-[2px] z-10" />

        {/* Ambient orbs */}
        <div className="fixed inset-0 z-10 pointer-events-none">
          <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />
          <div className="absolute top-40 -right-24 h-80 w-80 rounded-full bg-fuchsia-500/12 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
        </div>

        {/* Scrolling Content */}
        <div className="relative z-20">
          <Navbar />
          <Hero />
          <AboutMe />
          <ProofGallery />
          <HowIHelp />
          <Workflow />
          <DigitalTwin />
          <ContactHub />
        </div>

        <ChatWidget />
      </main>
    </LanguageProvider>
  );
}
