export interface FlightResult {
  id: string;
  airline: string;
  airlineLogo: string;
  flightNumber: string;
  fromCode: string;
  fromCity: string;
  toCode: string;
  toCity: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  stops: string;
  price: number;
  badge?: string;
  seatsRemaining: number;
}

export interface HotelResult {
  id: string;
  name: string;
  location: string;
  city: string;
  rating: number;
  reviewsCount: number;
  image: string;
  pricePerNight: number;
  originalPrice: number;
  amenities: string[];
  tag?: string;
}

export interface TrainResult {
  id: string;
  trainName: string;
  trainNumber: string;
  fromStation: string;
  toStation: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  days: string[];
  classes: {
    name: string;
    price: number;
    status: "AVAILABLE" | "RAC" | "WL";
    statusText: string;
  }[];
}

export interface BusResult {
  id: string;
  operator: string;
  busType: string;
  fromCity: string;
  toCity: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  rating: number;
  price: number;
  seatsLeft: number;
  amenities: string[];
}

export interface CabResult {
  id: string;
  vehicleType: string;
  model: string;
  seats: number;
  features: string[];
  image: string;
  pricePerKm: number;
  totalEstimate: number;
  eta: string;
}

export interface HolidayPackageResult {
  id: string;
  title: string;
  destination: string;
  duration: string;
  nights: number;
  days: number;
  inclusions: string[];
  image: string;
  price: number;
  rating: number;
}

export const MOCK_FLIGHTS: FlightResult[] = [
  {
    id: "fl-101",
    airline: "IndiGo",
    airlineLogo: "✈️",
    flightNumber: "6E-2041",
    fromCode: "DEL",
    fromCity: "New Delhi",
    toCode: "GOI",
    toCity: "Goa",
    departureTime: "06:00 AM",
    arrivalTime: "08:35 AM",
    duration: "2h 35m",
    stops: "Non-stop",
    price: 4299,
    badge: "Cheapest",
    seatsRemaining: 4,
  },
  {
    id: "fl-102",
    airline: "Air India",
    airlineLogo: "🛩️",
    flightNumber: "AI-865",
    fromCode: "DEL",
    fromCity: "New Delhi",
    toCode: "BOM",
    toCity: "Mumbai",
    departureTime: "09:15 AM",
    arrivalTime: "11:30 AM",
    duration: "2h 15m",
    stops: "Non-stop",
    price: 5499,
    badge: "Free Meals",
    seatsRemaining: 8,
  },
  {
    id: "fl-103",
    airline: "Vistara",
    airlineLogo: "✨",
    flightNumber: "UK-943",
    fromCode: "BOM",
    fromCity: "Mumbai",
    toCode: "BLR",
    toCity: "Bengaluru",
    departureTime: "02:40 PM",
    arrivalTime: "04:30 PM",
    duration: "1h 50m",
    stops: "Non-stop",
    price: 4899,
    badge: "Premium Economy Available",
    seatsRemaining: 3,
  },
  {
    id: "fl-104",
    airline: "Akasa Air",
    airlineLogo: "🚀",
    flightNumber: "QP-1122",
    fromCode: "DEL",
    fromCity: "New Delhi",
    toCode: "SXR",
    toCity: "Srinagar",
    departureTime: "11:20 AM",
    arrivalTime: "01:05 PM",
    duration: "1h 45m",
    stops: "Non-stop",
    price: 5199,
    badge: "Fastest",
    seatsRemaining: 6,
  },
];

export const MOCK_HOTELS: HotelResult[] = [
  {
    id: "ht-1",
    name: "Taj Exotica Resort & Spa",
    location: "Benaulim, South Goa",
    city: "Goa",
    rating: 4.9,
    reviewsCount: 3200,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
    pricePerNight: 14500,
    originalPrice: 22000,
    amenities: ["Private Beach", "Infinity Pool", "Spa & Wellness", "Free WiFi", "Breakfast Included"],
    tag: "Luxury 5-Star",
  },
  {
    id: "ht-2",
    name: "The Lalit Grand Palace",
    location: "Gupkar Road, Srinagar",
    city: "Srinagar",
    rating: 4.8,
    reviewsCount: 1850,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
    pricePerNight: 12900,
    originalPrice: 18000,
    amenities: ["Lake View", "Heritage Architecture", "Heated Pool", "Fine Dining"],
    tag: "Heritage Palace",
  },
  {
    id: "ht-3",
    name: "Munnar Tea Hills Resort",
    location: "Pallivasal, Munnar",
    city: "Kerala",
    rating: 4.7,
    reviewsCount: 940,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
    pricePerNight: 4800,
    originalPrice: 8500,
    amenities: ["Valley View", "Campfire", "Trekking", "Free Breakfast"],
    tag: "Apna Recommended",
  },
  {
    id: "ht-4",
    name: "Umaid Bhawan Boutique Villa",
    location: "Bani Park, Jaipur",
    city: "Jaipur",
    rating: 4.6,
    reviewsCount: 2100,
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80",
    pricePerNight: 3600,
    originalPrice: 6000,
    amenities: ["Rooftop Restaurant", "Traditional Music", "Swimming Pool"],
    tag: "Best Seller",
  },
];

export const MOCK_TRAINS: TrainResult[] = [
  {
    id: "tr-22436",
    trainName: "Vande Bharat Express",
    trainNumber: "22436",
    fromStation: "New Delhi (NDLS)",
    toStation: "Varanasi Jn (BSB)",
    departureTime: "06:00 AM",
    arrivalTime: "02:00 PM",
    duration: "8h 00m",
    days: ["Mon", "Tue", "Wed", "Fri", "Sat", "Sun"],
    classes: [
      { name: "CC (Chair Car)", price: 1750, status: "AVAILABLE", statusText: "CURR_AVBL-042" },
      { name: "EC (Exec Chair)", price: 3300, status: "AVAILABLE", statusText: "AVAILABLE-014" },
    ],
  },
  {
    id: "tr-12952",
    trainName: "Mumbai Rajdhani Express",
    trainNumber: "12952",
    fromStation: "New Delhi (NDLS)",
    toStation: "Mumbai Central (MMCT)",
    departureTime: "04:55 PM",
    arrivalTime: "08:35 AM (+1)",
    duration: "15h 40m",
    days: ["Daily"],
    classes: [
      { name: "3A (3rd AC)", price: 2450, status: "AVAILABLE", statusText: "AVAILABLE-088" },
      { name: "2A (2nd AC)", price: 3580, status: "AVAILABLE", statusText: "AVAILABLE-024" },
      { name: "1A (1st AC)", price: 4920, status: "RAC", statusText: "RAC-006" },
    ],
  },
  {
    id: "tr-12002",
    trainName: "Bhopal Shatabdi Express",
    trainNumber: "12002",
    fromStation: "New Delhi (NDLS)",
    toStation: "Agra Cantt (AGC)",
    departureTime: "06:00 AM",
    arrivalTime: "07:50 AM",
    duration: "1h 50m",
    days: ["Daily"],
    classes: [
      { name: "CC (Chair Car)", price: 790, status: "AVAILABLE", statusText: "AVAILABLE-120" },
      { name: "EC (Exec Chair)", price: 1480, status: "AVAILABLE", statusText: "AVAILABLE-030" },
    ],
  },
];

export const MOCK_BUSES: BusResult[] = [
  {
    id: "bus-1",
    operator: "Zingbus Luxury AC Sleeper",
    busType: "Volvo Multi-Axle A/C Sleeper (2+1)",
    fromCity: "New Delhi",
    toCity: "Manali",
    departureTime: "07:30 PM",
    arrivalTime: "08:30 AM (+1)",
    duration: "13h 00m",
    rating: 4.8,
    price: 1199,
    seatsLeft: 12,
    amenities: ["Live Tracking", "Blanket", "Water Bottle", "Charging Point", "Reclining Seats"],
  },
  {
    id: "bus-2",
    operator: "IntrCity SmartBus Premium",
    busType: "AC Seater / Sleeper (2+2)",
    fromCity: "Mumbai",
    toCity: "Goa",
    departureTime: "08:00 PM",
    arrivalTime: "07:00 AM (+1)",
    duration: "11h 00m",
    rating: 4.7,
    price: 999,
    seatsLeft: 8,
    amenities: ["Clean Washroom", "In-bus Wifi", "Snacks", "CCTV"],
  },
  {
    id: "bus-3",
    operator: "VRL Travels Express",
    busType: "Scania AC Multi-Axle Sleeper",
    fromCity: "Bengaluru",
    toCity: "Hyderabad",
    departureTime: "10:15 PM",
    arrivalTime: "06:45 AM (+1)",
    duration: "8h 30m",
    rating: 4.9,
    price: 850,
    seatsLeft: 15,
    amenities: ["Emergency Pillow", "Live GPS", "Flexi Cancellation"],
  },
];

export const MOCK_CABS: CabResult[] = [
  {
    id: "cab-1",
    vehicleType: "Sedan (Swift Dzire / Etios)",
    model: "Comfy 4 Seater",
    seats: 4,
    features: ["AC", "Luggage Carrier", "Zero Hidden Charges", "Top Driver Rating"],
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80",
    pricePerKm: 12,
    totalEstimate: 2400,
    eta: "5 Mins away",
  },
  {
    id: "cab-2",
    vehicleType: "SUV (Ertiga / Innova Crysta)",
    model: "Spacious 6-7 Seater",
    seats: 7,
    features: ["Dual AC", "Extra Legroom", "Carrier for 5 Bags", "Sanitized Cab"],
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80",
    pricePerKm: 17,
    totalEstimate: 3400,
    eta: "8 Mins away",
  },
  {
    id: "cab-3",
    vehicleType: "Electric Green Cab (Tata Tigor EV)",
    model: "Eco-Friendly 4 Seater",
    seats: 4,
    features: ["Zero Emission", "Silent Ride", "Free Water Bottle", "Instant OTP"],
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=600&q=80",
    pricePerKm: 11,
    totalEstimate: 2100,
    eta: "3 Mins away",
  },
];

export const MOCK_HOLIDAYS: HolidayPackageResult[] = [
  {
    id: "hol-1",
    title: "Mesmerizing Kashmir Houseboat & Snow Valley",
    destination: "Srinagar, Gulmarg, Pahalgam",
    duration: "5 Nights / 6 Days",
    nights: 5,
    days: 6,
    inclusions: ["3 Star Hotels + 1 Night Houseboat", "Daily Breakfast & Dinner", "Shikara Ride", "Private Cab Transfer"],
    image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80",
    price: 14999,
    rating: 4.9,
  },
  {
    id: "hol-2",
    title: "Romantic Kerala Backwaters & Tea Gardens",
    destination: "Munnar, Thekkady, Alleppey",
    duration: "4 Nights / 5 Days",
    nights: 4,
    days: 5,
    inclusions: ["Luxury Houseboat Stay", "Tea Plantation Tour", "Ayurvedic Massage", "Airport Pickup"],
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
    price: 12499,
    rating: 4.8,
  },
  {
    id: "hol-3",
    title: "Royal Golden Triangle Heritage Tour",
    destination: "Delhi, Agra, Jaipur",
    duration: "3 Nights / 4 Days",
    nights: 3,
    days: 4,
    inclusions: ["Taj Mahal Sunrise Entry", "Amer Fort Elephant/Jeep Safari", "Heritage Hotels", "English Guide"],
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80",
    price: 9999,
    rating: 4.7,
  },
];
