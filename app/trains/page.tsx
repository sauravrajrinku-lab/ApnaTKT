"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AIChatBot from "@/components/AIChatBot";
import { MOCK_TRAINS, TrainResult } from "@/lib/mockData";
import { formatINR } from "@/lib/utils";
import { Train, Clock, CheckCircle2, ShieldCheck } from "lucide-react";

export default function TrainsPage() {
  const [selectedTrain, setSelectedTrain] = useState<{
    train: TrainResult;
    cls: { name: string; price: number; statusText: string };
  } | null>(null);
  const [booked, setBooked] = useState(false);

  const confirmTrain = () => {
    setBooked(true);
    setTimeout(() => {
      setBooked(false);
      setSelectedTrain(null);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white transition-colors">
      <Navbar />

      <main className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-red-600 to-amber-500 rounded-3xl p-6 text-white mb-8 shadow-xl">
          <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full uppercase tracking-wider">
            IRCTC Train Ticket Booking 🚆
          </span>
          <h1 className="text-2xl sm:text-3xl font-black mt-2">
            Vande Bharat & Express Train Schedules
          </h1>
          <p className="text-xs text-amber-100 font-semibold mt-1">
            Official IRCTC Partner • Zero Payment Gateway Charges on Tatkal
          </p>
        </div>

        <div className="space-y-6">
          {MOCK_TRAINS.map((tr) => (
            <div
              key={tr.id}
              className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-slate-100 dark:border-slate-700"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-700 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="bg-red-600 text-white text-xs font-black px-2.5 py-0.5 rounded-lg">
                      #{tr.trainNumber}
                    </span>
                    <h3 className="text-lg font-black">{tr.trainName}</h3>
                  </div>
                  <div className="flex gap-2 text-xs font-semibold text-slate-400 mt-1">
                    <span>Runs On: {tr.days.join(", ")}</span>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div>
                    <div className="text-lg font-black">{tr.departureTime}</div>
                    <div className="text-xs text-slate-500">{tr.fromStation}</div>
                  </div>
                  <div className="text-xs font-bold text-slate-400 px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-full">
                    {tr.duration}
                  </div>
                  <div>
                    <div className="text-lg font-black">{tr.arrivalTime}</div>
                    <div className="text-xs text-slate-500">{tr.toStation}</div>
                  </div>
                </div>
              </div>

              {/* Class Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mt-4">
                {tr.classes.map((cls, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedTrain({ train: tr, cls })}
                    className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 hover:border-red-500 cursor-pointer transition-all flex items-center justify-between"
                  >
                    <div>
                      <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                        {cls.name}
                      </div>
                      <div className="text-xs font-black text-emerald-600 mt-0.5">
                        {cls.statusText}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-black">{formatINR(cls.price)}</div>
                      <span className="text-[10px] font-bold text-red-600 uppercase">Book Now</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>

      {selectedTrain && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 max-w-md w-full rounded-3xl p-6 shadow-2xl relative">
            {booked ? (
              <div className="text-center py-6">
                <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-2 animate-bounce" />
                <h3 className="text-xl font-black">Train Ticket Reserved! 🚆</h3>
                <p className="text-xs text-slate-500 mt-1">
                  PNR details sent to your WhatsApp.
                </p>
              </div>
            ) : (
              <div>
                <h3 className="text-lg font-black">
                  {selectedTrain.train.trainName} ({selectedTrain.train.trainNumber})
                </h3>
                <p className="text-xs text-slate-500">
                  {selectedTrain.cls.name} • {selectedTrain.cls.statusText}
                </p>

                <div className="my-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 space-y-2 text-xs">
                  <div className="flex justify-between font-bold">
                    <span>Ticket Fare:</span>
                    <span>{formatINR(selectedTrain.cls.price)}</span>
                  </div>
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>IRCTC Agent Fee:</span>
                    <span>₹0 (Waived)</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedTrain(null)}
                    className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmTrain}
                    className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md"
                  >
                    Pay & Book PNR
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
