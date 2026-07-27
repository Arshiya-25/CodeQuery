"use client";

import React from "react";
import Link from "next/link";
import { Particles } from "@/components/magicui/particles";
import {
  IconArrowRight,
  IconSearch,
  IconMessage2,
  IconTrendingUp,
} from "@tabler/icons-react";

/**
 * LandingPage component serves as the dedicated portal for logged-out visitors.
 * Features a dark theme, particles background, floating mock post cards,
 * clear CTA buttons, and a "How It Works" section.
 */
export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-black text-white overflow-y-auto overflow-x-hidden flex flex-col justify-start">
      {/* Premium background particles */}
      <Particles
        className="absolute inset-0 z-0 pointer-events-none"
        quantity={120}
        color="#f97316"
        size={0.6}
        staticity={40}
      />

      {/* Embedded style tag for floating micro-animations */}
      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0.5deg); }
          50% { transform: translateY(-12px) rotate(-0.5deg); }
        }
        @keyframes float-reverse {
          0%, 100% { transform: translateY(0px) rotate(-0.5deg); }
          50% { transform: translateY(12px) rotate(0.5deg); }
        }
        .animate-float-1 {
          animation: float-slow 7s ease-in-out infinite;
        }
        .animate-float-2 {
          animation: float-reverse 8s ease-in-out infinite;
        }
      `}</style>

      {/* Hero Section */}
      <div className="relative z-10 container mx-auto px-4 min-h-[90vh] lg:min-h-screen flex flex-col items-center justify-center py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full max-w-7xl">
          {/* Hero Left: Headline, Subtext, CTAs */}
          <div className="space-y-6 lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-400">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500 animate-pulse" />
              Empowering Student Preparation
            </div>

            <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight text-white">
              <span className="bg-linear-to-r from-orange-400 via-orange-500 to-amber-500 bg-clip-text text-transparent">
                Real
              </span>{" "}
              Rounds.{" "}
              <span className="bg-linear-to-r from-orange-400 via-orange-500 to-amber-500 bg-clip-text text-transparent">
                Real
              </span>{" "}
              Experiences.{" "}
              <span className="bg-linear-to-r from-orange-400 via-orange-500 to-amber-500 bg-clip-text text-transparent">
                Real
              </span>{" "}
              Prep.
            </h1>

            <p className="text-base md:text-lg text-neutral-400 max-w-2xl leading-relaxed mx-auto lg:mx-0">
              The student-first platform for sharing real Online Assessment (OA)
              experiences, technical interview questions, and placement
              insights. Tap into community wisdom to land your target offer.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
              <Link href="/register">
                <button className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-8 py-4 font-bold text-white shadow-lg shadow-orange-950/30 duration-300 hover:bg-orange-500 hover:shadow-orange-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer">
                  <span>Get Started</span>
                  <IconArrowRight className="h-5 w-5" />
                </button>
              </Link>

              <Link href="/questions">
                <button className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 px-8 py-4 font-bold text-white duration-300 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer">
                  <span>Try Demo</span>
                </button>
              </Link>
            </div>
          </div>

          {/* Hero Right: Decorative Floating Cards */}
          <div className="relative lg:col-span-5 h-87.5 md:h-100 w-full flex items-center justify-center select-none">
            {/* Card 1: Floating top-left */}
            <div className="absolute top-4 left-4 md:left-0 w-72.5 md:w-[320px] rounded-xl border border-white/10 bg-neutral-950/80 p-4 shadow-xl backdrop-blur-md animate-float-1 hover:border-orange-500/40 hover:bg-neutral-900/40 transition-colors duration-300">
              <div className="flex flex-wrap gap-1.5 text-[10px] font-semibold mb-3">
                <span className="rounded-full bg-blue-500/10 px-2 py-0.5 text-blue-400 border border-blue-500/20">
                  Google
                </span>
                <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-emerald-400 border border-emerald-500/20">
                  OA
                </span>
                <span className="rounded-full bg-purple-500/10 px-2 py-0.5 text-purple-400 border border-purple-500/20">
                  SDE Intern
                </span>
              </div>
              <h3 className="font-bold text-sm text-white mb-1 line-clamp-1">
                Google OA Experience Summer 2026
              </h3>
              <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed mb-3">
                Two coding questions on graphs and dynamic programming. 1st
                question was a variation of grid path optimization...
              </p>
              <div className="flex items-center justify-between border-t border-white/5 pt-2 text-[10px] text-neutral-400">
                <div className="flex items-center gap-1.5">
                  <span className="h-4.5 w-4.5 rounded-full bg-orange-500 text-black flex items-center justify-center font-bold text-[8px]">
                    AM
                  </span>
                  <span className="font-medium text-neutral-300">Amit M.</span>
                  <span className="text-orange-400 font-bold">(142)</span>
                </div>
                <span>2 hours ago</span>
              </div>
            </div>

            {/* Card 2: Floating bottom-right */}
            <div className="absolute bottom-4 right-4 md:right-0 w-72.5 md:w-[320px] rounded-xl border border-white/10 bg-neutral-950/80 p-4 shadow-xl backdrop-blur-md animate-float-2 hover:border-orange-500/40 hover:bg-neutral-900/40 transition-colors duration-300">
              <div className="flex flex-wrap gap-1.5 text-[10px] font-semibold mb-3">
                <span className="rounded-full bg-blue-500/10 px-2 py-0.5 text-blue-400 border border-blue-500/20">
                  Microsoft
                </span>
                <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-emerald-400 border border-emerald-500/20">
                  Interview
                </span>
                <span className="rounded-full bg-purple-500/10 px-2 py-0.5 text-purple-400 border border-purple-500/20">
                  SWE
                </span>
              </div>
              <h3 className="font-bold text-sm text-white mb-1 line-clamp-1">
                Microsoft L61 Technical Rounds
              </h3>
              <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed mb-3">
                Asked system design of TinyURL and deep dive into LLD of a
                parking lot system. Focus heavily on database choices...
              </p>
              <div className="flex items-center justify-between border-t border-white/5 pt-2 text-[10px] text-neutral-400">
                <div className="flex items-center gap-1.5">
                  <span className="h-4.5 w-4.5 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-[8px]">
                    ND
                  </span>
                  <span className="font-medium text-neutral-300">Neha D.</span>
                  <span className="text-orange-400 font-bold">(85)</span>
                </div>
                <span>1 day ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="relative z-10 bg-neutral-950/60 border-t border-white/10 py-24 md:py-32 backdrop-blur-sm">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-3">
              How it works
            </h2>
            <p className="text-sm text-neutral-400">
              Three simple steps to prepare effectively and learn from real
              experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center p-6 rounded-xl border border-white/5 bg-neutral-900/40">
              <div className="h-12 w-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 mb-4">
                <IconSearch className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-neutral-200 mb-2">
                Browse Experiences
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Access a student-curated feed of real OA questions, coding
                rounds, and interview answers.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center p-6 rounded-xl border border-white/5 bg-neutral-900/40">
              <div className="h-12 w-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 mb-4">
                <IconMessage2 className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-neutral-200 mb-2">
                Share & Discuss
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Contribute your own OA questions or interview details and answer
                queries to build your reputation score.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center p-6 rounded-xl border border-white/5 bg-neutral-900/40">
              <div className="h-12 w-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 mb-4">
                <IconTrendingUp className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-neutral-200 mb-2">
                Ace Placements
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Pinpoint round types, companies, and roles dynamically to narrow
                down your preparation roadmap.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
