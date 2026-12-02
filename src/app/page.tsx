"use client";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PortfolioExperience from "@/components/PortfolioExperience";
import SocialLinks from "@/components/SocialLinks";
import CalmPause from "@/components/CalmPause";
import ContactHub from "@/components/ContactHub";
import ChatWidget from "@/components/ChatWidget";
export default function Home(){return <LanguageProvider><main className="relative min-h-screen overflow-hidden bg-[#080d17] text-white selection:bg-cyan-200/25 selection:text-white"><div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden"><div className="absolute -top-48 left-[-10rem] h-[32rem] w-[32rem] rounded-full bg-cyan-500/[0.075] blur-[130px]"/><div className="absolute right-[-12rem] top-[28rem] h-[34rem] w-[34rem] rounded-full bg-violet-500/[0.07] blur-[140px]"/><div className="absolute bottom-[-12rem] left-1/3 h-[30rem] w-[30rem] rounded-full bg-blue-500/[0.06] blur-[140px]"/><div className="absolute inset-0 opacity-[0.09] [background-image:radial-gradient(rgba(255,255,255,0.5)_0.7px,transparent_0.7px)] [background-size:24px_24px]"/></div><div className="relative z-10"><Navbar/><Hero/><PortfolioExperience/><SocialLinks/><CalmPause/><ContactHub/><footer className="border-t border-white/[0.07] px-4 py-8"><div className="mx-auto flex max-w-6xl flex-col gap-2 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between"><span>ATR / Personal Digital Space</span><span>أفكار، تجارب، ومشاريع تتطور باستمرار.</span></div></footer></div><ChatWidget/></main></LanguageProvider>}
