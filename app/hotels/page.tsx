"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AIChatBot from "@/components/AIChatBot";
import { MOCK_HOTELS, HotelResult } from "@/lib/mockData";
import { formatINR } from "@/lib/utils";
import { Building2, Star, MapPin, CheckCircle2, ShieldCheck } from "lucide-react";

export default function HotelsPage() {
  const [selectedHotel, setSelectedHotel] = useState<HotelResult | null>(null);
  const [booked, setBooked] = useState(false);

  const confirmHotel = () => {
    setBooked(true);
    setTimeout(() => {
      setBooked(false);
      setSelectedHotel(null);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white transition-colors">
      <Navbar />

      <main className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-red-600 to-amber-500 rounded-3xl p-6 text-white mb-8 shadow-xl">
          <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full uppercase tracking-wider">
            Hotel Search
          </span>
          <h1 className="text-2xl sm:text-3xl font-black mt-2">
            Top Luxury & Budget Hotels in India 🏨
          </h1>
          <p className="text-xs text-amber-100 font-semibold mt-1">
            Free Breakfast • Pay @ Hotel Option • 100% Verified Reviews
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {MOCK_HOTELS.map((hotel) => (
            <div
              key={hotel.id}
              className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-700 flex flex-col md:flex-row group"
            >
              <div className="md:w-1/2 h-56 md:h-auto relative overflow-hidden">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-md uppercase">
                  {hotel.tag}
                </span>
              </div>

              <div className="p-5 md:w-1/2 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 text-amber-400 text-xs font-bold mb-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{hotel.rating}</span>
                    <span className="text-slate-400">({hotel.reviewsCount} reviews)</span>
                  </div>

                  <h3 className="text-lg font-black leading-snug">{hotel.name}</h3>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-red-500" />
                    <span>{hotel.location}</span>
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {hotel.amenities.slice(0, 3).map((a, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                      >
                        {a}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 line-through">
                      {formatINR(hotel.originalPrice)}
                    </span>
                    <div className="text-xl font-black text-slate-900 dark:text-white">
                      {formatINR(hotel.pricePerNight)}{" "}
                      <span className="text-[10px] text-slate-400 font-medium">/ night</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedHotel(hotel)}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs rounded-xl shadow-md"
                  >
                    SELECT ROOM
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {selectedHotel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 max-w-md w-full rounded-3xl overflow-hidden shadow-2xl p-6 relative">
            {booked ? (
              <div className="text-center py-6">
                <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-2 animate-bounce" />
                <h3 className="text-xl font-black">Hotel Room Reserved! 🏨</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Confirmation sent to WhatsApp & Email.
                </p>
              </div>
            ) : (
              <div>
                <h3 className="text-lg font-black">{selectedHotel.name}</h3>
                <p className="text-xs text-slate-500">{selectedHotel.location}</p>

                <div className="my-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 space-y-2 text-xs">
                  <div className="flex justify-between font-bold">
                    <span>Total Nightly Charge:</span>
                    <span>{formatINR(selectedHotel.pricePerNight)}</span>
                  </div>
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>Included:</span>
                    <span>Free WiFi & Breakfast</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedHotel(null)}
                    className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmHotel}
                    className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md"
                  >
                    Confirm Booking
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
