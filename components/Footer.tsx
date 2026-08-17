"use client";

import Link from "next/link";
import {
  Plane,
  Share2,
  Globe,
  MessageCircle,
  Video,
  Send,
  Heart,
  ShieldCheck,
  Smartphone,
  Headphones,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Col 1: About Apna TKT */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center font-bold">
                <Plane className="w-6 h-6 rotate-45" />
              </div>
              <span className="text-2xl font-black text-white tracking-tight">
                Apna<span className="text-amber-400">TKT</span>
              </span>
            </Link>

            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              India's favorite AI-powered travel booking platform. Safar Apna, Style Apna! 🇮🇳
            </p>

            <div className="flex items-center space-x-3">
              <a
                href="#"
                className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-red-500 hover:border-red-500 transition-colors"
                title="Instagram"
              >
                <Share2 className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-red-500 hover:border-red-500 transition-colors"
                title="Facebook"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-red-500 hover:border-red-500 transition-colors"
                title="Twitter"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-red-500 hover:border-red-500 transition-colors"
                title="YouTube"
              >
                <Video className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Travel Services */}
          <div>
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider mb-4 border-l-2 border-red-600 pl-3">
              Travel Services
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold text-slate-400">
              <li>
                <Link href="/flights" className="hover:text-red-400 transition-colors">
                  ✈️ Flight Tickets (Domestic & Int'l)
                </Link>
              </li>
              <li>
                <Link href="/hotels" className="hover:text-red-400 transition-colors">
                  🏨 Hotels & Resorts Booking
                </Link>
              </li>
              <li>
                <Link href="/trains" className="hover:text-red-400 transition-colors">
                  🚂 IRCTC Train Ticket Booking
                </Link>
              </li>
              <li>
                <Link href="/buses" className="hover:text-red-400 transition-colors">
                  🚌 Volvo Bus Booking
                </Link>
              </li>
              <li>
                <Link href="/holidays" className="hover:text-red-400 transition-colors">
                  🌴 Customized Holiday Packages
                </Link>
              </li>
              <li>
                <Link href="/cabs" className="hover:text-red-400 transition-colors">
                  🚖 Airport & Outstation Cabs
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Support & Care */}
          <div>
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider mb-4 border-l-2 border-amber-500 pl-3">
              Support & Safety
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold text-slate-400">
              <li className="flex items-center gap-2">
                <Headphones className="w-4 h-4 text-red-500" />
                <span>24x7 Support: 1800-APNA-TKT</span>
              </li>
              <li>
                <a href="#" className="hover:text-amber-400 transition-colors">
                  Help Center & FAQs
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-400 transition-colors">
                  Zero Cancellation Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-400 transition-colors">
                  Travel Insurance Guarantee
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-400 transition-colors">
                  Instant Refund Tracker
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: App Download & Newsletter */}
          <div>
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider mb-4 border-l-2 border-emerald-500 pl-3">
              Get Apna App
            </h4>
            <p className="text-xs text-slate-400 mb-3">
              Get instant ₹500 discount on your first mobile app booking!
            </p>

            <div className="flex flex-col gap-2 mb-4">
              <button className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs font-bold text-white flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-amber-400" />
                <span>Google Play Store</span>
              </button>
              <button className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs font-bold text-white flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-red-400" />
                <span>Apple App Store</span>
              </button>
            </div>

            {/* Newsletter */}
            <div className="relative">
              <input
                type="email"
                placeholder="Enter email for secret deals"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl text-xs px-3.5 py-2.5 text-white focus:outline-none focus:ring-1 focus:ring-red-500"
              />
              <button className="absolute right-1 top-1 bottom-1 px-3 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold flex items-center justify-center">
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-slate-500">
          <p>© 2026 Apna TKT Pvt. Ltd. | Made with ❤️ in India 🇮🇳</p>

          <div className="flex items-center space-x-3 text-[11px]">
            <span className="text-slate-400 font-bold">Payments Accepted:</span>
            <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
              UPI
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
              Paytm
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
              RuPay
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
              Visa
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
