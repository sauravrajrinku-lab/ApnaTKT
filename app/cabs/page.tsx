"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AIChatBot from "@/components/AIChatBot";
import { MOCK_CABS, CabResult } from "@/lib/mockData";
import { formatINR } from "@/lib/utils";
import { Car, CheckCircle2, ShieldCheck, Zap } from "lucide-react";

export default function CabsPage() {
  const [selectedCab, setSelectedCab] = useState<CabResult | null>(null);
  const [booked, setBooked] = useState(false);

  const confirmCab = () => {
    setBooked(true);
    setTimeout(() => {
      setBooked(false);
      setSelectedCab(null);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white transition-colors">
      <Navbar />

      <main className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-red-600 to-amber-500 rounded-3xl p-6 text-white mb-8 shadow-xl">
          <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full uppercase tracking-wider">
            Airport & Outstation Cabs 🚖
          </span>
          <h1 className="text-2xl sm:text-3xl font-black mt-2">
            Intercity Cabs & Electric Rentals
          </h1>
          <p className="text-xs text-amber-100 font-semibold mt-1">
            Zero Toll & State Tax Surprise • Sanitized Vehicles • Top Rated Drivers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MOCK_CABS.map((cab) => (
            <div
              key={cab.id}
              className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-700 flex flex-col justify-between"
            >
              <div>
                <div className="h-44 relative">
                  <img
                    src={cab.image}
                    alt={cab.vehicleType}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-emerald-600 text-white text-[10px] font-black px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
                    <Zap className="w-3 h-3" />
                    <span>{cab.eta}</span>
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-base font-black">{cab.vehicleType}</h3>
                  <p className="text-xs text-slate-500 font-semibold">{cab.model} • {cab.seats} Passengers</p>

                  <div className="mt-4 space-y-1.5">
                    {cab.features.map((f, i) => (
                      <div key={i} className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between mt-4">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Estimated Fare</span>
                  <div className="text-xl font-black">{formatINR(cab.totalEstimate)}</div>
                  <span className="text-[10px] text-emerald-600 font-bold">₹{cab.pricePerKm}/km</span>
                </div>

                <button
                  onClick={() => setSelectedCab(cab)}
                  className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs rounded-xl shadow-md"
                >
                  BOOK CAB
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {selectedCab && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 max-w-md w-full rounded-3xl p-6 shadow-2xl relative">
            {booked ? (
              <div className="text-center py-6">
                <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-2 animate-bounce" />
                <h3 className="text-xl font-black">Cab Dispatched! 🚖</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Driver details & OTP sent to WhatsApp.
                </p>
              </div>
            ) : (
              <div>
                <h3 className="text-lg font-black">{selectedCab.vehicleType}</h3>
                <p className="text-xs text-slate-500">{selectedCab.model}</p>

                <div className="my-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 space-y-2 text-xs">
                  <div className="flex justify-between font-black text-sm">
                    <span>Estimated Total Fare:</span>
                    <span className="text-red-600">{formatINR(selectedCab.totalEstimate)}</span>
                  </div>
                  <p className="text-[11px] text-slate-500">Includes Toll Tax, Driver Allowance & Fuel.</p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedCab(null)}
                    className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmCab}
                    className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md"
                  >
                    Confirm Driver Pickup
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
