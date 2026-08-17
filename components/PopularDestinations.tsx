"use client";

import { motion } from "framer-motion";
import { POPULAR_DESTINATIONS } from "@/lib/destinations";
import { formatINR } from "@/lib/utils";
import { MapPin, Star, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function PopularDestinations() {
  return (
    <section className="py-16 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 text-xs font-black uppercase tracking-wider mb-2">
            <MapPin className="w-4 h-4 text-amber-600" />
            <span>Trending Across India</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            📍 Popular Destinations
          </h2>
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mt-2">
            Explore India's most loved places with curated packages & flight deals
          </p>
        </div>

        {/* 6 Grid Destination Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {POPULAR_DESTINATIONS.map((dest, index) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="relative h-80 rounded-3xl overflow-hidden shadow-xl group cursor-pointer"
            >
              <Link href={`/holidays?dest=${encodeURIComponent(dest.name)}`}>
                {/* Background Image */}
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent group-hover:from-slate-950/90 transition-colors" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                  <span className="bg-white/20 backdrop-blur-md text-white text-xs font-black px-3 py-1 rounded-full border border-white/30">
                    {dest.state}
                  </span>

                  <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white group-hover:bg-red-600 group-hover:border-red-600 transition-colors">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>

                {/* Bottom Card Content */}
                <div className="absolute bottom-4 left-4 right-4 z-10 text-white">
                  <div className="flex items-center gap-1.5 text-amber-400 text-xs font-bold mb-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{dest.rating}</span>
                    <span className="text-white/70">({dest.reviewsCount.toLocaleString()} reviews)</span>
                  </div>

                  <h3 className="text-2xl font-black tracking-tight">{dest.name}</h3>
                  <p className="text-xs font-semibold text-amber-200 uppercase tracking-wider mb-3">
                    "{dest.tagline}"
                  </p>

                  <div className="flex items-center justify-between border-t border-white/20 pt-3 text-xs">
                    <span className="text-white/80 font-medium">Starting from</span>
                    <span className="text-lg font-black text-amber-300">{formatINR(dest.startingPrice)}</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
