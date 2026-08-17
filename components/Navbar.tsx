"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Plane,
  Building2,
  Train,
  Bus,
  Palmtree,
  Car,
  DollarSign,
  Menu,
  X,
  Bell,
  User,
  Sun,
  Moon,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import LoginModal from "./LoginModal";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [currency, setCurrency] = useState("INR (₹)");
  const [darkMode, setDarkMode] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const navLinks = [
    {
      name: "Flights",
      href: "/flights",
      icon: Plane,
      subItems: ["Domestic Flights", "International Flights", "Flight Status", "Web Check-in"],
    },
    {
      name: "Hotels",
      href: "/hotels",
      icon: Building2,
      subItems: ["Budget Hotels", "Luxury Resorts", "Homestays & Villas", "Hourly Stays"],
    },
    {
      name: "Trains",
      href: "/trains",
      icon: Train,
      subItems: ["Vande Bharat", "IRCTC Ticket", "PNR Status", "Live Train Running"],
    },
    {
      name: "Buses",
      href: "/buses",
      icon: Bus,
      subItems: ["Volvo Sleeper", "State RTC Buses", "Intercity Cab", "Bus Tracking"],
    },
    {
      name: "Holidays",
      href: "/holidays",
      icon: Palmtree,
      subItems: ["Kashmir Packages", "Goa Beach Tour", "Kerala Backwaters", "Honeymoon Specials"],
    },
    {
      name: "Cabs",
      href: "/cabs",
      icon: Car,
      subItems: ["Outstation Cabs", "Airport Transfers", "Hourly Rental", "Electric Cabs"],
    },
    {
      name: "Forex",
      href: "/#forex",
      icon: DollarSign,
      subItems: ["Currency Notes", "Multi-Currency Card", "Reload Forex", "Send Money Abroad"],
    },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-md py-3"
            : "bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 text-white py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Left Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-white text-red-600 shadow-md flex items-center justify-center font-bold transform group-hover:scale-105 transition-transform">
                <Plane className="w-6 h-6 rotate-45" />
              </div>
              <div className="flex flex-col">
                <span
                  className={`text-2xl font-extrabold tracking-tight ${
                    scrolled ? "text-red-600 dark:text-red-500" : "text-white"
                  }`}
                >
                  Apna<span className="text-amber-400">TKT</span>
                </span>
                <span
                  className={`text-[10px] tracking-wider font-semibold uppercase -mt-1 ${
                    scrolled ? "text-slate-600 dark:text-slate-400" : "text-amber-100"
                  }`}
                >
                  Safar Apna, Style Apna 🇮🇳
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <div
                    key={link.name}
                    className="relative group"
                    onMouseEnter={() => setActiveDropdown(link.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <Link
                      href={link.href}
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                        scrolled
                          ? "text-slate-700 dark:text-slate-200 hover:text-red-600 dark:hover:text-red-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                          : "text-white/90 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{link.name}</span>
                      <ChevronDown className="w-3 h-3 opacity-70 group-hover:rotate-180 transition-transform" />
                    </Link>

                    {/* Dropdown Menu */}
                    {activeDropdown === link.name && (
                      <div className="absolute top-full left-0 mt-1 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                        {link.subItems.map((sub, idx) => (
                          <Link
                            key={idx}
                            href={link.href}
                            className="block px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-red-50 dark:hover:bg-slate-700 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                          >
                            {sub}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Right Header Actions */}
            <div className="hidden lg:flex items-center space-x-3">
              {/* Currency Selector */}
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-transparent border cursor-pointer focus:outline-none ${
                  scrolled
                    ? "border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                    : "border-white/30 text-white"
                }`}
              >
                <option value="INR (₹)" className="text-slate-900">
                  🇮🇳 INR (₹)
                </option>
                <option value="USD ($)" className="text-slate-900">
                  🇺🇸 USD ($)
                </option>
              </select>

              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className={`p-2 rounded-lg transition-colors ${
                  scrolled
                    ? "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200"
                    : "hover:bg-white/10 text-white"
                }`}
                title="Toggle Theme"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Notification Bell */}
              <button
                className={`relative p-2 rounded-lg transition-colors ${
                  scrolled
                    ? "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200"
                    : "hover:bg-white/10 text-white"
                }`}
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              </button>

              {/* Login / Signup Button */}
              <button
                onClick={() => setLoginModalOpen(true)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm ${
                  scrolled
                    ? "border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white dark:border-red-500 dark:text-red-400"
                    : "bg-white text-red-600 hover:bg-amber-100"
                }`}
              >
                <User className="w-4 h-4" />
                <span>Login / Signup</span>
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={toggleDarkMode}
                className={`p-2 rounded-lg ${scrolled ? "text-slate-800 dark:text-white" : "text-white"}`}
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2 rounded-lg ${scrolled ? "text-slate-800 dark:text-white" : "text-white"}`}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Slide-over Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 pt-3 pb-6 animate-in slide-in-from-top duration-300">
            <div className="grid grid-cols-2 gap-2 mb-4">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-medium hover:bg-red-50 hover:text-red-600"
                  >
                    <Icon className="w-4 h-4 text-red-600" />
                    <span>{link.name}</span>
                  </Link>
                );
              })}
            </div>
            <div className="flex flex-col gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setLoginModalOpen(true);
                }}
                className="w-full py-2.5 bg-red-600 text-white rounded-xl font-bold text-sm text-center shadow-md"
              >
                Login / Register
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Login Modal */}
      <LoginModal isOpen={loginModalOpen} onClose={() => setLoginModalOpen(false)} />
    </>
  );
}
