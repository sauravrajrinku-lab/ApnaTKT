"use client";

import { motion } from "framer-motion";
import { HOT_DEALS } from "@/lib/deals";
import { formatINR } from "@/lib/utils";
import { Flame, Clock, Share2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function HotDeals() {
  const shareOnWhatsApp = (dealTitle: string, price: number, destination: string) => {
    const text = encodeURIComponent(
      `🔥 *Apna TKT Hot Deal!* 🔥\n\n*${dealTitle}* to *${destination}* for just *${formatINR(
        price
      )}*!\nBook now on Apna TKT: Safar Apna, Style Apna 🇮🇳`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank");
  };

  return (
    <section className="py-16 bg-slate-50 dark:bg-slate-900/50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 text-xs font-black uppercase tracking-wider mb-2">
              <Flame className="w-4 h-4 fill-red-600 animate-pulse" />
              <span>Flash Sale</span>
            </div>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              🔥 Aaj Ke Hot Deals
            </h2>
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mt-1">
              Handpicked travel offers with unbeatable Indian prices
            </p>
          </div>
          <Link
            href="/holidays"
            className="mt-4 sm:mt-0 text-sm font-extrabold text-red-600 dark:text-red-400 hover:underline flex items-center gap-1"
          >
            <span>View All Deals</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Deals Cards Carousel / Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HOT_DEALS.map((deal, index) => (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-700 flex flex-col group"
            >
              {/* Image & Badges */}
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={deal.image}
                  alt={deal.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Discount Badge */}
                <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-black px-3 py-1 rounded-full shadow-md uppercase tracking-wider">
                  {deal.discountBadge}
                </span>

                {/* WhatsApp Share Icon Button */}
                <button
                  onClick={() => shareOnWhatsApp(deal.title, deal.discountedPrice, deal.destination)}
                  className="absolute top-3 right-3 p-2 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-md transition-transform active:scale-95"
                  title="Share on WhatsApp"
                >
                  <Share2 className="w-4 h-4" />
                </button>

                {/* Timer Badge */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-md text-amber-300 text-xs font-bold px-2.5 py-1 rounded-lg">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{deal.validUntil}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-black text-red-600 dark:text-red-400 uppercase tracking-widest">
                    {deal.tag}
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-1 leading-snug">
                    {deal.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">
                    Destination: <strong className="text-slate-700 dark:text-slate-200">{deal.destination}</strong>
                  </p>
                </div>

                {/* Price & Action */}
                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 line-through font-semibold">
                      {formatINR(deal.originalPrice)}
                    </span>
                    <div className="text-xl font-black text-slate-900 dark:text-white">
                      {formatINR(deal.discountedPrice)}
                    </div>
                  </div>

                  <Link
                    href={`/holidays?dest=${encodeURIComponent(deal.destination)}`}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold rounded-xl shadow-md shadow-red-500/20 flex items-center gap-1 transition-transform active:scale-95"
                  >
                    <span>Book Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
