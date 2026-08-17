import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HotDeals from "@/components/HotDeals";
import PopularDestinations from "@/components/PopularDestinations";
import WhyChooseUs from "@/components/WhyChooseUs";
import AIChatBot from "@/components/AIChatBot";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Apna TKT | Safar Apna, Style Apna 🇮🇳",
  description:
    "Book cheap flights, luxury hotels, IRCTC trains, Volvo buses, and customized holiday packages in India with zero convenience fee and AI travel assistant.",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-slate-900 transition-colors">
      <Navbar />
      <HeroSection />
      <HotDeals />
      <PopularDestinations />
      <WhyChooseUs />
      <AIChatBot />
      <Footer />
    </main>
  );
}
