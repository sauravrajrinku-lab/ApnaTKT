import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Apna TKT | Safar Apna, Style Apna 🇮🇳",
  description:
    "India's leading travel booking platform for Flights, Hotels, IRCTC Trains, Volvo Buses, Cabs & Holidays. AI Chatbot assistance and zero convenience fees.",
  keywords: [
    "Apna TKT",
    "Flight Booking India",
    "IRCTC Train Ticket",
    "Vande Bharat Booking",
    "Hotels in Goa",
    "Kashmir Holiday Package",
    "Volvo Bus Ticket",
  ],
  authors: [{ name: "Apna TKT Pvt Ltd" }],
  openGraph: {
    title: "Apna TKT | Safar Apna, Style Apna 🇮🇳",
    description: "Book cheap flights, hotels, trains & holiday packages with AI travel assistant.",
    siteName: "Apna TKT",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        {/* Google Analytics Placeholder */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'GA-MEASUREMENT-ID-PLACEHOLDER');
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-colors">
        {children}
      </body>
    </html>
  );
}
