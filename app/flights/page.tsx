"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AIChatBot from "@/components/AIChatBot";
import { MOCK_FLIGHTS, FlightResult } from "@/lib/mockData";
import { formatINR } from "@/lib/utils";
import { Plane, Filter, Clock, ShieldCheck, ArrowRight, CheckCircle2, X } from "lucide-react";

export default function FlightsPage() {
  const [selectedAirline, setSelectedAirline] = useState("All");
  const [sortBy, setSortBy] = useState<"price" | "duration">("price");
  const [bookedFlight, setBookedFlight] = useState<FlightResult | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const filteredFlights = MOCK_FLIGHTS.filter(
    (f) => selectedAirline === "All" || f.airline === selectedAirline
  ).sort((a, b) => (sortBy === "price" ? a.price - b.price : a.duration.localeCompare(b.duration)));

  const handleBook = (flight: FlightResult) => {
    setBookedFlight(flight);
  };

  const confirmBooking = () => {
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setBookedFlight(null);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white transition-colors">
      <Navbar />

      <main className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Bar */}
        <div className="bg-gradient-to-r from-red-600 to-amber-500 rounded-3xl p-6 text-white mb-8 shadow-xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full uppercase tracking-wider">
                Flight Search Results
              </span>
              <h1 className="text-2xl sm:text-3xl font-black mt-2">
                New Delhi (DEL) ✈️ Goa (GOI)
              </h1>
              <p className="text-xs text-amber-100 font-semibold mt-1">
                Found {filteredFlights.length} Direct & Connecting Flights
              </p>
            </div>

            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md p-2 rounded-2xl border border-white/20 text-xs">
              <ShieldCheck className="w-5 h-5 text-amber-300" />
              <span>100% Refundable Fares Available</span>
            </div>
          </div>
        </div>

        {/* Filter & Listing Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar Filter */}
          <div className="lg:col-span-3 bg-white dark:bg-slate-800 p-5 rounded-3xl shadow-md border border-slate-100 dark:border-slate-700 h-fit">
            <div className="flex items-center justify-between mb-4 border-b border-slate-100 dark:border-slate-700 pb-3">
              <h3 className="font-extrabold text-sm flex items-center gap-2">
                <Filter className="w-4 h-4 text-red-600" />
                <span>Filter Flights</span>
              </h3>
              <button
                onClick={() => setSelectedAirline("All")}
                className="text-xs text-red-600 font-bold hover:underline"
              >
                Reset
              </button>
            </div>

            {/* Airline Filter */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">
                Airlines
              </label>
              <div className="space-y-2">
                {["All", "IndiGo", "Air India", "Vistara", "Akasa Air"].map((airline) => (
                  <label key={airline} className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                    <input
                      type="radio"
                      name="airlineFilter"
                      checked={selectedAirline === airline}
                      onChange={() => setSelectedAirline(airline)}
                      className="accent-red-600"
                    />
                    <span>{airline}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Sort Filter */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">
                Sort By
              </label>
              <div className="space-y-2">
                <button
                  onClick={() => setSortBy("price")}
                  className={`w-full py-2 px-3 rounded-xl text-xs font-bold text-left border ${
                    sortBy === "price"
                      ? "border-red-600 bg-red-50 dark:bg-slate-700 text-red-600 dark:text-red-400"
                      : "border-slate-200 dark:border-slate-700"
                  }`}
                >
                  Cheapest First (₹)
                </button>
                <button
                  onClick={() => setSortBy("duration")}
                  className={`w-full py-2 px-3 rounded-xl text-xs font-bold text-left border ${
                    sortBy === "duration"
                      ? "border-red-600 bg-red-50 dark:bg-slate-700 text-red-600 dark:text-red-400"
                      : "border-slate-200 dark:border-slate-700"
                  }`}
                >
                  Fastest Duration
                </button>
              </div>
            </div>
          </div>

          {/* Flights Cards List */}
          <div className="lg:col-span-9 space-y-4">
            {filteredFlights.map((flight) => (
              <div
                key={flight.id}
                className="bg-white dark:bg-slate-800 p-5 rounded-3xl shadow-md border border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:shadow-xl transition-shadow"
              >
                {/* Airline & Times */}
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 rounded-2xl bg-red-50 dark:bg-slate-700 flex items-center justify-center text-2xl shadow-inner">
                    {flight.airlineLogo}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                        {flight.airline}
                      </h4>
                      <span className="text-[10px] font-bold text-slate-400 px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700">
                        {flight.flightNumber}
                      </span>
                    </div>

                    <div className="flex items-center gap-6 mt-2">
                      <div>
                        <div className="text-lg font-black">{flight.departureTime}</div>
                        <div className="text-xs font-semibold text-slate-500">{flight.fromCode}</div>
                      </div>

                      <div className="flex flex-col items-center">
                        <span className="text-[11px] font-bold text-slate-400">{flight.duration}</span>
                        <div className="w-20 h-0.5 bg-slate-200 dark:bg-slate-700 relative my-1">
                          <Plane className="w-3 h-3 text-red-500 absolute -top-1 left-1/2 -translate-x-1/2" />
                        </div>
                        <span className="text-[10px] font-extrabold text-emerald-600">{flight.stops}</span>
                      </div>

                      <div>
                        <div className="text-lg font-black">{flight.arrivalTime}</div>
                        <div className="text-xs font-semibold text-slate-500">{flight.toCode}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Price & Booking Button */}
                <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100 dark:border-slate-700">
                  <div className="text-right">
                    {flight.badge && (
                      <span className="text-[10px] font-black uppercase text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded-full">
                        {flight.badge}
                      </span>
                    )}
                    <div className="text-2xl font-black text-slate-900 dark:text-white">
                      {formatINR(flight.price)}
                    </div>
                    <div className="text-[10px] font-semibold text-emerald-600">
                      Only {flight.seatsRemaining} seats left!
                    </div>
                  </div>

                  <button
                    onClick={() => handleBook(flight)}
                    className="mt-2 px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs rounded-xl shadow-md flex items-center gap-1 transition-transform active:scale-95 cursor-pointer"
                  >
                    <span>BOOK NOW</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Booking Confirmation Modal */}
      {bookedFlight && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 max-w-md w-full rounded-3xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800 p-6 relative">
            <button
              onClick={() => setBookedFlight(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500"
            >
              <X className="w-4 h-4" />
            </button>

            {bookingSuccess ? (
              <div className="text-center py-6">
                <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-2 animate-bounce" />
                <h3 className="text-xl font-black">Booking Confirmed! 🎉</h3>
                <p className="text-xs text-slate-500 mt-1">
                  E-ticket sent to your WhatsApp & Email. Have a safe flight! 🇮🇳
                </p>
              </div>
            ) : (
              <div>
                <span className="text-xs font-black text-red-600 uppercase">Apna TKT Checkout</span>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-1">
                  {bookedFlight.airline} ({bookedFlight.flightNumber})
                </h3>
                <p className="text-xs text-slate-500">
                  {bookedFlight.fromCity} ➔ {bookedFlight.toCity} ({bookedFlight.departureTime})
                </p>

                <div className="my-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 space-y-2 text-xs">
                  <div className="flex justify-between font-semibold">
                    <span>Base Fare:</span>
                    <span>{formatINR(bookedFlight.price - 400)}</span>
                  </div>
                  <div className="flex justify-between font-semibold">
                    <span>Convenience Fee:</span>
                    <span className="text-emerald-600 font-bold">FREE (₹0)</span>
                  </div>
                  <div className="flex justify-between font-black text-sm border-t pt-2 border-slate-200 dark:border-slate-700">
                    <span>Total Amount:</span>
                    <span className="text-red-600">{formatINR(bookedFlight.price)}</span>
                  </div>
                </div>

                <button
                  onClick={confirmBooking}
                  className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-red-500/20"
                >
                  PAY WITH UPI / CARDS ({formatINR(bookedFlight.price)})
                </button>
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
