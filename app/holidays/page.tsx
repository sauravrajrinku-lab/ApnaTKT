"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AIChatBot from "@/components/AIChatBot";
import { MOCK_HOLIDAYS, HolidayPackageResult } from "@/lib/mockData";
import { formatINR } from "@/lib/utils";
import { Palmtree, Star, CheckCircle2, Calendar, MapPin } from "lucide-react";

export default function HolidaysPage() {
  const [selectedPkg, setSelectedPkg] = useState<HolidayPackageResult | null>(null);
  const [booked, setBooked] = useState(false);

  const confirmPkg = () => {
    setBooked(true);
    setTimeout(() => {
      setBooked(false);
      setSelectedPkg(null);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white transition-colors">
      <Navbar />

      <main className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-red-600 to-amber-500 rounded-3xl p-6 text-white mb-8 shadow-xl">
          <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full uppercase tracking-wider">
            Curated Holiday Packages 🌴
          </span>
          <h1 className="text-2xl sm:text-3xl font-black mt-2">
            Kashmir, Kerala & Rajasthan All-Inclusive Tours
          </h1>
          <p className="text-xs text-amber-100 font-semibold mt-1">
            Flights + Hotels + Sightseeing Cabs + Free Meals Included
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MOCK_HOLIDAYS.map((pkg) => (
            <div
              key={pkg.id}
              className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-700 flex flex-col justify-between group"
            >
              <div>
                <div className="h-52 relative overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-amber-300 font-black text-xs px-3 py-1 rounded-full border border-amber-300/30">
                    {pkg.duration}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-1 text-amber-400 text-xs font-bold mb-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{pkg.rating}</span>
                  </div>

                  <h3 className="text-lg font-black leading-snug">{pkg.title}</h3>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-1 font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-red-500" />
                    <span>{pkg.destination}</span>
                  </p>

                  <div className="mt-4 space-y-1">
                    <span className="text-[11px] font-black text-slate-400 uppercase">Package Includes:</span>
                    {pkg.inclusions.map((inc, i) => (
                      <div key={i} className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                        <span>{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between mt-4">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold">Starting Price</span>
                  <div className="text-2xl font-black text-slate-900 dark:text-white">
                    {formatINR(pkg.price)}
                  </div>
                </div>

                <button
                  onClick={() => setSelectedPkg(pkg)}
                  className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs rounded-xl shadow-md"
                >
                  ENQUIRE & BOOK
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {selectedPkg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 max-w-md w-full rounded-3xl p-6 shadow-2xl relative">
            {booked ? (
              <div className="text-center py-6">
                <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-2 animate-bounce" />
                <h3 className="text-xl font-black">Holiday Inquiry Sent! 🌴</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Our travel specialist will call you in 5 minutes!
                </p>
              </div>
            ) : (
              <div>
                <h3 className="text-lg font-black">{selectedPkg.title}</h3>
                <p className="text-xs text-slate-500">{selectedPkg.destination} • {selectedPkg.duration}</p>

                <div className="my-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 space-y-2 text-xs">
                  <div className="flex justify-between font-black text-sm">
                    <span>Package Price (Per Person):</span>
                    <span className="text-red-600">{formatINR(selectedPkg.price)}</span>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Includes 3-Star/4-Star Hotels, Breakfast & Dinner, Sightseeing Cab & Airport Pickup.
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedPkg(null)}
                    className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmPkg}
                    className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md"
                  >
                    Send Instant WhatsApp Request
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <AIChatBot />
      <Footer />
    </div>
  );
}
