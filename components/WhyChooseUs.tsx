"use client";

import { ShieldCheck, Wallet, Headset, Zap } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: ShieldCheck,
      color: "text-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800",
      title: "🛡️ 100% Secure Booking",
      description: "Safe & seamless payments with PhonePe, Paytm UPI, Credit/Debit Cards & NetBanking.",
    },
    {
      icon: Wallet,
      color: "text-amber-500 bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800",
      title: "💰 Best Price Guarantee",
      description: "Lowest Indian flight & hotel fares guaranteed. Find lower? We refund 2X the difference!",
    },
    {
      icon: Headset,
      color: "text-red-500 bg-red-50 dark:bg-red-950/50 border-red-200 dark:border-red-800",
      title: "📞 24/7 Apna Helpline",
      description: "Toll-free customer support at 1800-APNA-TKT. Speak directly with friendly travel experts.",
    },
    {
      icon: Zap,
      color: "text-purple-500 bg-purple-50 dark:bg-purple-950/50 border-purple-200 dark:border-purple-800",
      title: "⚡ Instant E-Tickets",
      description: "Get official e-tickets & boarding passes instantly on WhatsApp & Email within 5 seconds.",
    },
  ];

  return (
    <section className="py-16 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-100 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            🌟 Why Choose Apna TKT?
          </h2>
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mt-1">
            Built by Indians, for Indians with love & trust
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-md border border-slate-100 dark:border-slate-700 flex flex-col items-start hover:shadow-xl transition-shadow"
              >
                <div
                  className={`w-12 h-12 rounded-2xl border flex items-center justify-center mb-4 ${item.color}`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
