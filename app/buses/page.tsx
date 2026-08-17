"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AIChatBot from "@/components/AIChatBot";
import { MOCK_BUSES, BusResult } from "@/lib/mockData";
import { formatINR } from "@/lib/utils";
import { Bus, Star, CheckCircle2, ShieldCheck, Armchair } from "lucide-react";

export default function BusesPage() {
  const [selectedBus, setSelectedBus] = useState<BusResult | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<number[]>([4, 5]);
  const [booked, setBooked] = useState(false);

  const confirmBus = () => {
    setBooked(true);
    setTimeout(() => {
      setBooked(false);
      setSelectedBus(null);
    }, 2000);
  };

  const toggleSeat = (seatNo: number) => {
    if (selectedSeats.includes(seatNo)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seatNo));
    } else {
      setSelectedSeats([...selectedSeats, seatNo]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white transition-colors">
      <Navbar />

      <main className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-red-600 to-amber-500 rounded-3xl p-6 text-white mb-8 shadow-xl">
          <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full uppercase tracking-wider">
            Intercity Volvo Bus Tickets 🚌
          </span>
          <h1 className="text-2xl sm:text-3xl font-black mt-2">
            AC Sleeper & Luxury Bus Booking
          </h1>
          <p className="text-xs text-amber-100 font-semibold mt-1">
            Live GPS Bus Tracking • Female Passenger Reserved Seats • Free Snacks
          </p>
        </div>

        <div className="space-y-6">
          {MOCK_BUSES.map((bus) => (
            <div
              key={bus.id}
              className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-slate-100 dark:border-slate-700 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="bg-red-100 dark:bg-red-950 text-red-600 dark:text-red-400 font-black text-xs px-2.5 py-1 rounded-full flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-red-600" />
                    <span>{bus.rating}</span>
                  </span>
                  <h3 className="text-lg font-black">{bus.operator}</h3>
                </div>
                <p className="text-xs font-semibold text-slate-500">{bus.busType}</p>

                <div className="flex items-center gap-6 pt-2">
                  <div>
                    <div className="text-base font-black">{bus.departureTime}</div>
                    <div className="text-xs text-slate-400">{bus.fromCity}</div>
                  </div>
                  <div className="text-xs font-bold text-slate-400 px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-full">
                    {bus.duration}
                  </div>
                  <div>
                    <div className="text-base font-black">{bus.arrivalTime}</div>
                    <div className="text-xs text-slate-400">{bus.toCity}</div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 pt-4 md:pt-0 border-slate-100 dark:border-slate-700">
                <div className="text-right">
                  <div className="text-2xl font-black">{formatINR(bus.price)}</div>
                  <div className="text-xs text-emerald-600 font-bold">{bus.seatsLeft} seats available</div>
                </div>

                <button
                  onClick={() => setSelectedBus(bus)}
                  className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs rounded-xl shadow-md"
                >
                  SELECT SEATS
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {selectedBus && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 max-w-md w-full rounded-3xl p-6 shadow-2xl relative">
            {booked ? (
              <div className="text-center py-6">
                <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-2 animate-bounce" />
                <h3 className="text-xl font-black">Bus Seat Booked! 🚌</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Boarding pass with live GPS link sent to WhatsApp.
                </p>
              </div>
            ) : (
              <div>
                <h3 className="text-lg font-black">{selectedBus.operator}</h3>
                <p className="text-xs text-slate-500">{selectedBus.busType}</p>

                {/* Seat Matrix Interactive Grid */}
                <div className="my-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800">
                  <span className="text-xs font-bold text-slate-400 block mb-2">
                    Select Your Seat Layout (Upper / Lower Berth):
                  </span>
                  <div className="grid grid-cols-4 gap-2">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((sNo) => {
                      const isSelected = selectedSeats.includes(sNo);
                      return (
                        <button
                          key={sNo}
                          onClick={() => toggleSeat(sNo)}
                          className={`p-2 rounded-xl text-xs font-bold flex flex-col items-center justify-center border transition-all ${
                            isSelected
                              ? "bg-red-600 text-white border-red-600 shadow-md scale-105"
                              : "bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-600"
                          }`}
                        >
                          <Armchair className="w-4 h-4 mb-0.5" />
                          <span>S{sNo}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex justify-between items-center my-3 text-xs font-black">
                  <span>Total ({selectedSeats.length} Seats):</span>
                  <span className="text-lg text-red-600">
                    {formatINR(selectedBus.price * selectedSeats.length)}
                  </span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedBus(null)}
                    className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmBus}
                    className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md"
                  >
                    Pay & Get Ticket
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
