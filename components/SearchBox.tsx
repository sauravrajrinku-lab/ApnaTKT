"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Plane,
  Building2,
  Train,
  Bus,
  Palmtree,
  Car,
  DollarSign,
  ArrowRightLeft,
  Calendar,
  Users,
  MapPin,
  Search,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { TOP_INDIAN_CITIES, City } from "@/lib/cities";

interface SearchBoxProps {
  initialTab?: string;
}

export default function SearchBox({ initialTab = "flights" }: SearchBoxProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(initialTab);

  // Flight State
  const [tripType, setTripType] = useState<"oneWay" | "roundTrip" | "multiCity">("oneWay");
  const [fromCity, setFromCity] = useState("New Delhi (DEL)");
  const [toCity, setToCity] = useState("Goa (GOI)");
  const [departDate, setDepartDate] = useState("2026-08-25");
  const [returnDate, setReturnDate] = useState("2026-08-30");
  const [passengers, setPassengers] = useState("1 Adult, Economy");

  // Hotel State
  const [hotelLocation, setHotelLocation] = useState("Goa");
  const [checkIn, setCheckIn] = useState("2026-08-25");
  const [checkOut, setCheckOut] = useState("2026-08-28");
  const [guests, setGuests] = useState("2 Guests, 1 Room");

  // Train State
  const [trainFrom, setTrainFrom] = useState("New Delhi (NDLS)");
  const [trainTo, setTrainTo] = useState("Varanasi Jn (BSB)");
  const [trainDate, setTrainDate] = useState("2026-08-26");
  const [trainClass, setTrainClass] = useState("All Classes");
  const [quota, setQuota] = useState("General");

  // Bus State
  const [busFrom, setBusFrom] = useState("New Delhi");
  const [busTo, setBusTo] = useState("Manali");
  const [busDate, setBusDate] = useState("2026-08-25");

  // Holiday State
  const [holidayDest, setHolidayDest] = useState("Kashmir");
  const [holidayBudget, setHolidayBudget] = useState("₹10,000 - ₹20,000");

  // Cab State
  const [cabType, setCabType] = useState<"outstation" | "airport" | "rental">("outstation");
  const [cabFrom, setCabFrom] = useState("Mumbai");
  const [cabTo, setCabTo] = useState("Pune");

  // Forex State
  const [forexCurrency, setForexCurrency] = useState("USD ($)");
  const [forexAmount, setForexAmount] = useState(500);

  // Swap From / To
  const swapCities = () => {
    const temp = fromCity;
    setFromCity(toCity);
    setToCity(temp);
  };

  const tabs = [
    { id: "flights", label: "Flights", icon: Plane },
    { id: "hotels", label: "Hotels", icon: Building2 },
    { id: "trains", label: "Trains", icon: Train },
    { id: "buses", label: "Buses", icon: Bus },
    { id: "holidays", label: "Holidays", icon: Palmtree },
    { id: "cabs", label: "Cabs", icon: Car },
    { id: "forex", label: "Forex", icon: DollarSign },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === "flights") {
      router.push(`/flights?from=${encodeURIComponent(fromCity)}&to=${encodeURIComponent(toCity)}&date=${departDate}`);
    } else if (activeTab === "hotels") {
      router.push(`/hotels?city=${encodeURIComponent(hotelLocation)}`);
    } else if (activeTab === "trains") {
      router.push(`/trains?from=${encodeURIComponent(trainFrom)}&to=${encodeURIComponent(trainTo)}`);
    } else if (activeTab === "buses") {
      router.push(`/buses?from=${encodeURIComponent(busFrom)}&to=${encodeURIComponent(busTo)}`);
    } else if (activeTab === "holidays") {
      router.push(`/holidays?dest=${encodeURIComponent(holidayDest)}`);
    } else if (activeTab === "cabs") {
      router.push(`/cabs?from=${encodeURIComponent(cabFrom)}&to=${encodeURIComponent(cabTo)}`);
    } else {
      alert(`Forex request submitted for $${forexAmount}! An agent will contact you on WhatsApp.`);
    }
  };

  return (
    <div className="w-full bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 p-4 sm:p-6 transition-all">
      {/* Navigation Tabs Header */}
      <div className="flex items-center space-x-1 sm:space-x-2 border-b border-slate-100 dark:border-slate-800 pb-4 overflow-x-auto scrollbar-none">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all ${
                isActive
                  ? "bg-red-600 text-white shadow-lg shadow-red-500/30 scale-105"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Dynamic Search Forms */}
      <form onSubmit={handleSearch} className="mt-6">
        {/* FLIGHTS FORM */}
        {activeTab === "flights" && (
          <div className="space-y-4">
            {/* Trip Type Radios */}
            <div className="flex items-center space-x-6 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="tripType"
                  checked={tripType === "oneWay"}
                  onChange={() => setTripType("oneWay")}
                  className="accent-red-600"
                />
                <span>One Way</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="tripType"
                  checked={tripType === "roundTrip"}
                  onChange={() => setTripType("roundTrip")}
                  className="accent-red-600"
                />
                <span>Round Trip</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="tripType"
                  checked={tripType === "multiCity"}
                  onChange={() => setTripType("multiCity")}
                  className="accent-red-600"
                />
                <span>Multi-City</span>
              </label>
            </div>

            {/* Fields Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
              {/* From City */}
              <div className="md:col-span-4 relative bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
                <label className="block text-[11px] font-bold text-slate-400 uppercase">From</label>
                <div className="flex items-center gap-2 mt-1">
                  <MapPin className="w-4 h-4 text-red-500 flex-shrink-0" />
                  <select
                    value={fromCity}
                    onChange={(e) => setFromCity(e.target.value)}
                    className="w-full bg-transparent font-extrabold text-sm text-slate-900 dark:text-white focus:outline-none cursor-pointer"
                  >
                    {TOP_INDIAN_CITIES.map((c) => (
                      <option key={c.code} value={`${c.name} (${c.code})`} className="text-slate-900">
                        {c.name} ({c.code}) - {c.state}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Swap Button */}
              <div className="hidden md:flex justify-center -mx-3 z-10">
                <button
                  type="button"
                  onClick={swapCities}
                  className="w-9 h-9 rounded-full bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 shadow-md flex items-center justify-center text-red-600 dark:text-red-400 hover:rotate-180 transition-transform"
                >
                  <ArrowRightLeft className="w-4 h-4" />
                </button>
              </div>

              {/* To City */}
              <div className="md:col-span-4 relative bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
                <label className="block text-[11px] font-bold text-slate-400 uppercase">To</label>
                <div className="flex items-center gap-2 mt-1">
                  <MapPin className="w-4 h-4 text-amber-500 flex-shrink-0" />
                  <select
                    value={toCity}
                    onChange={(e) => setToCity(e.target.value)}
                    className="w-full bg-transparent font-extrabold text-sm text-slate-900 dark:text-white focus:outline-none cursor-pointer"
                  >
                    {TOP_INDIAN_CITIES.map((c) => (
                      <option key={c.code} value={`${c.name} (${c.code})`} className="text-slate-900">
                        {c.name} ({c.code}) - {c.state}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Departure & Return Date */}
              <div className="md:col-span-4 grid grid-cols-2 gap-2">
                <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
                  <label className="block text-[11px] font-bold text-slate-400 uppercase">Departure</label>
                  <input
                    type="date"
                    value={departDate}
                    onChange={(e) => setDepartDate(e.target.value)}
                    className="w-full bg-transparent font-extrabold text-xs text-slate-900 dark:text-white focus:outline-none mt-1"
                  />
                </div>
                <div
                  className={`bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700 ${
                    tripType === "oneWay" ? "opacity-40" : ""
                  }`}
                >
                  <label className="block text-[11px] font-bold text-slate-400 uppercase">Return</label>
                  <input
                    type="date"
                    disabled={tripType === "oneWay"}
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="w-full bg-transparent font-extrabold text-xs text-slate-900 dark:text-white focus:outline-none mt-1"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* HOTELS FORM */}
        {activeTab === "hotels" && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5 bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
              <label className="block text-[11px] font-bold text-slate-400 uppercase">City or Property Name</label>
              <div className="flex items-center gap-2 mt-1">
                <Building2 className="w-4 h-4 text-red-500" />
                <input
                  type="text"
                  value={hotelLocation}
                  onChange={(e) => setHotelLocation(e.target.value)}
                  placeholder="e.g. Goa, Taj Exotica, Jaipur"
                  className="w-full bg-transparent font-extrabold text-sm text-slate-900 dark:text-white focus:outline-none"
                />
              </div>
            </div>

            <div className="md:col-span-4 grid grid-cols-2 gap-2">
              <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
                <label className="block text-[11px] font-bold text-slate-400 uppercase">Check-in</label>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full bg-transparent font-extrabold text-xs text-slate-900 dark:text-white focus:outline-none mt-1"
                />
              </div>
              <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
                <label className="block text-[11px] font-bold text-slate-400 uppercase">Check-out</label>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full bg-transparent font-extrabold text-xs text-slate-900 dark:text-white focus:outline-none mt-1"
                />
              </div>
            </div>

            <div className="md:col-span-3 bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
              <label className="block text-[11px] font-bold text-slate-400 uppercase">Guests & Rooms</label>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full bg-transparent font-extrabold text-xs text-slate-900 dark:text-white focus:outline-none mt-1 cursor-pointer"
              >
                <option value="1 Guest, 1 Room">1 Guest, 1 Room</option>
                <option value="2 Guests, 1 Room">2 Guests, 1 Room</option>
                <option value="3 Guests, 1 Room">3 Guests, 1 Room</option>
                <option value="4 Guests, 2 Rooms">4 Guests, 2 Rooms</option>
              </select>
            </div>
          </div>
        )}

        {/* TRAINS FORM */}
        {activeTab === "trains" && (
          <div className="space-y-3">
            <div className="flex items-center gap-4 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <span className="font-bold text-red-600">Quota:</span>
              <label className="flex items-center gap-1 cursor-pointer">
                <input type="radio" name="quota" checked={quota === "General"} onChange={() => setQuota("General")} className="accent-red-600" />
                <span>General</span>
              </label>
              <label className="flex items-center gap-1 cursor-pointer">
                <input type="radio" name="quota" checked={quota === "Tatkal"} onChange={() => setQuota("Tatkal")} className="accent-red-600" />
                <span className="text-red-600 font-bold">⚡ Tatkal</span>
              </label>
              <label className="flex items-center gap-1 cursor-pointer">
                <input type="radio" name="quota" checked={quota === "Ladies"} onChange={() => setQuota("Ladies")} className="accent-red-600" />
                <span>Ladies</span>
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-4 bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
                <label className="block text-[11px] font-bold text-slate-400 uppercase">From Station</label>
                <input
                  type="text"
                  value={trainFrom}
                  onChange={(e) => setTrainFrom(e.target.value)}
                  className="w-full bg-transparent font-extrabold text-sm text-slate-900 dark:text-white focus:outline-none mt-1"
                />
              </div>

              <div className="md:col-span-4 bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
                <label className="block text-[11px] font-bold text-slate-400 uppercase">To Station</label>
                <input
                  type="text"
                  value={trainTo}
                  onChange={(e) => setTrainTo(e.target.value)}
                  className="w-full bg-transparent font-extrabold text-sm text-slate-900 dark:text-white focus:outline-none mt-1"
                />
              </div>

              <div className="md:col-span-4 grid grid-cols-2 gap-2">
                <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
                  <label className="block text-[11px] font-bold text-slate-400 uppercase">Date</label>
                  <input
                    type="date"
                    value={trainDate}
                    onChange={(e) => setTrainDate(e.target.value)}
                    className="w-full bg-transparent font-extrabold text-xs text-slate-900 dark:text-white focus:outline-none mt-1"
                  />
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
                  <label className="block text-[11px] font-bold text-slate-400 uppercase">Class</label>
                  <select
                    value={trainClass}
                    onChange={(e) => setTrainClass(e.target.value)}
                    className="w-full bg-transparent font-extrabold text-xs text-slate-900 dark:text-white focus:outline-none mt-1"
                  >
                    <option value="All Classes">All Classes</option>
                    <option value="3A">3AC (3A)</option>
                    <option value="2A">2AC (2A)</option>
                    <option value="1A">1AC (1A)</option>
                    <option value="SL">Sleeper (SL)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* BUSES FORM */}
        {activeTab === "buses" && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-4 bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
              <label className="block text-[11px] font-bold text-slate-400 uppercase">From City</label>
              <input
                type="text"
                value={busFrom}
                onChange={(e) => setBusFrom(e.target.value)}
                className="w-full bg-transparent font-extrabold text-sm text-slate-900 dark:text-white focus:outline-none mt-1"
              />
            </div>
            <div className="md:col-span-4 bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
              <label className="block text-[11px] font-bold text-slate-400 uppercase">To City</label>
              <input
                type="text"
                value={busTo}
                onChange={(e) => setBusTo(e.target.value)}
                className="w-full bg-transparent font-extrabold text-sm text-slate-900 dark:text-white focus:outline-none mt-1"
              />
            </div>
            <div className="md:col-span-4 bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
              <label className="block text-[11px] font-bold text-slate-400 uppercase">Journey Date</label>
              <input
                type="date"
                value={busDate}
                onChange={(e) => setBusDate(e.target.value)}
                className="w-full bg-transparent font-extrabold text-xs text-slate-900 dark:text-white focus:outline-none mt-1"
              />
            </div>
          </div>
        )}

        {/* HOLIDAYS FORM */}
        {activeTab === "holidays" && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-6 bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
              <label className="block text-[11px] font-bold text-slate-400 uppercase">Destination</label>
              <input
                type="text"
                value={holidayDest}
                onChange={(e) => setHolidayDest(e.target.value)}
                placeholder="e.g. Kashmir, Kerala, Goa"
                className="w-full bg-transparent font-extrabold text-sm text-slate-900 dark:text-white focus:outline-none mt-1"
              />
            </div>
            <div className="md:col-span-6 bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
              <label className="block text-[11px] font-bold text-slate-400 uppercase">Budget Per Person</label>
              <select
                value={holidayBudget}
                onChange={(e) => setHolidayBudget(e.target.value)}
                className="w-full bg-transparent font-extrabold text-xs text-slate-900 dark:text-white focus:outline-none mt-1 cursor-pointer"
              >
                <option value="Under ₹10,000">Under ₹10,000</option>
                <option value="₹10,000 - ₹20,000">₹10,000 - ₹20,000</option>
                <option value="₹20,000 - ₹50,000">₹20,000 - ₹50,000</option>
                <option value="Luxury ₹50,000+">Luxury ₹50,000+</option>
              </select>
            </div>
          </div>
        )}

        {/* CABS FORM */}
        {activeTab === "cabs" && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-6 bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
              <label className="block text-[11px] font-bold text-slate-400 uppercase">Pick-up Location</label>
              <input
                type="text"
                value={cabFrom}
                onChange={(e) => setCabFrom(e.target.value)}
                className="w-full bg-transparent font-extrabold text-sm text-slate-900 dark:text-white focus:outline-none mt-1"
              />
            </div>
            <div className="md:col-span-6 bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
              <label className="block text-[11px] font-bold text-slate-400 uppercase">Drop Location</label>
              <input
                type="text"
                value={cabTo}
                onChange={(e) => setCabTo(e.target.value)}
                className="w-full bg-transparent font-extrabold text-sm text-slate-900 dark:text-white focus:outline-none mt-1"
              />
            </div>
          </div>
        )}

        {/* FOREX FORM */}
        {activeTab === "forex" && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-6 bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
              <label className="block text-[11px] font-bold text-slate-400 uppercase">Currency Needed</label>
              <select
                value={forexCurrency}
                onChange={(e) => setForexCurrency(e.target.value)}
                className="w-full bg-transparent font-extrabold text-sm text-slate-900 dark:text-white focus:outline-none mt-1 cursor-pointer"
              >
                <option value="USD ($)">USD - US Dollar</option>
                <option value="EUR (€)">EUR - Euro</option>
                <option value="AED (DH)">AED - UAE Dirham</option>
                <option value="THB (฿)">THB - Thai Baht</option>
                <option value="GBP (£)">GBP - British Pound</option>
              </select>
            </div>
            <div className="md:col-span-6 bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
              <label className="block text-[11px] font-bold text-slate-400 uppercase">Amount</label>
              <input
                type="number"
                value={forexAmount}
                onChange={(e) => setForexAmount(Number(e.target.value))}
                className="w-full bg-transparent font-extrabold text-sm text-slate-900 dark:text-white focus:outline-none mt-1"
              />
            </div>
          </div>
        )}

        {/* Action Button */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Zero Convenience Fee on First Booking • Instant WhatsApp E-ticket</span>
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 hover:opacity-95 text-white font-extrabold text-sm rounded-2xl shadow-xl shadow-red-500/25 flex items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>SEARCH {activeTab.toUpperCase()}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
