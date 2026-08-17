"use client";

import SearchBox from "./SearchBox";
import { Sparkles, MapPin, ShieldCheck, Award, HeartHandshake } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-gradient-to-br from-red-600 via-rose-600 to-amber-500 text-white">
      {/* Decorative SVG Pattern Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="mandala" width="80" height="80" patternUnits="userSpaceOnUse">
              <circle cx="40" cy="40" r="30" fill="none" stroke="#FFFFFF" strokeWidth="1" />
              <circle cx="40" cy="40" r="20" fill="none" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="4 2" />
              <path d="M 40 10 L 40 70 M 10 40 L 70 40" stroke="#FFFFFF" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#mandala)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title & Badge */}
        <div className="text-center max-w-3xl mx-auto mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-amber-200 text-xs font-extrabold uppercase tracking-wider mb-4 shadow-sm">
            <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
            <span>India's Most Trusted Travel App</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight drop-shadow-md">
            Apna Safar, Apni Marzi 🇮🇳
          </h1>

          <p className="mt-3 text-base sm:text-lg text-amber-100 font-semibold max-w-xl mx-auto">
            Flights • Hotels • Trains • Buses • Holidays • Cabs
          </p>

          {/* Quick Badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-4 text-xs font-bold text-white/90">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-amber-300" />
              100% Confirmed Tickets
            </span>
            <span className="flex items-center gap-1">
              <Award className="w-4 h-4 text-amber-300" />
              Best Price Guarantee
            </span>
            <span className="flex items-center gap-1">
              <HeartHandshake className="w-4 h-4 text-amber-300" />
              24x7 Apna Support
            </span>
          </div>
        </div>

        {/* Dynamic Search Box Container */}
        <div className="max-w-5xl mx-auto">
          <SearchBox />
        </div>
      </div>
    </section>
  );
}
