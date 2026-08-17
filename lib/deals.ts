export interface Deal {
  id: string;
  title: string;
  destination: string;
  image: string;
  originalPrice: number;
  discountedPrice: number;
  discountBadge: string;
  validUntil: string;
  category: "Flight" | "Hotel" | "Holiday" | "Train";
  tag: string;
}

export const HOT_DEALS: Deal[] = [
  {
    id: "deal-1",
    title: "Goa Beach Bash Package",
    destination: "Goa",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
    originalPrice: 8999,
    discountedPrice: 4499,
    discountBadge: "50% OFF",
    validUntil: "Ends in 6 Hours",
    category: "Holiday",
    tag: "🔥 Aaj Ka Super Deal",
  },
  {
    id: "deal-2",
    title: "Srinagar Snow & Houseboat Stay",
    destination: "Kashmir",
    image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80",
    originalPrice: 14999,
    discountedPrice: 8999,
    discountBadge: "FLAT ₹6,000 OFF",
    validUntil: "Limited Seats",
    category: "Holiday",
    tag: "❄️ Winter Special",
  },
  {
    id: "deal-3",
    title: "Kerala Backwaters Luxury Cruise",
    destination: "Kerala",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
    originalPrice: 11999,
    discountedPrice: 6999,
    discountBadge: "40% OFF",
    validUntil: "Valid till Sunday",
    category: "Hotel",
    tag: "🌴 God's Own Deal",
  },
  {
    id: "deal-4",
    title: "Vande Bharat Express Special Fares",
    destination: "Varanasi / Delhi",
    image: "https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=800&q=80",
    originalPrice: 2499,
    discountedPrice: 1699,
    discountBadge: "FAST & CHEAP",
    validUntil: "Instant E-Ticket",
    category: "Train",
    tag: "⚡ Superfast",
  },
  {
    id: "deal-5",
    title: "Royal Forts & Palaces Explorer",
    destination: "Rajasthan",
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80",
    originalPrice: 16999,
    discountedPrice: 9999,
    discountBadge: "ROYAL SAVINGS",
    validUntil: "Ends Tonight",
    category: "Holiday",
    tag: "👑 Heritage Tour",
  },
  {
    id: "deal-6",
    title: "Manali Solang Valley Adventure",
    destination: "Manali",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
    originalPrice: 7999,
    discountedPrice: 3999,
    discountBadge: "50% DISCOUNT",
    validUntil: "Selling Fast",
    category: "Holiday",
    tag: "🏔️ Mountain Blast",
  },
];
