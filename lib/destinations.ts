export interface Destination {
  id: string;
  name: string;
  tagline: string;
  state: string;
  image: string;
  startingPrice: number;
  rating: number;
  reviewsCount: number;
  popularFor: string[];
}

export const POPULAR_DESTINATIONS: Destination[] = [
  {
    id: "dest-goa",
    name: "Goa",
    tagline: "Beach Paradise",
    state: "Goa",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=80",
    startingPrice: 2999,
    rating: 4.8,
    reviewsCount: 14200,
    popularFor: ["Beaches", "Nightlife", "Water Sports", "Seafood"],
  },
  {
    id: "dest-kashmir",
    name: "Kashmir",
    tagline: "Heaven on Earth",
    state: "Jammu & Kashmir",
    image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1000&q=80",
    startingPrice: 5999,
    rating: 4.9,
    reviewsCount: 9800,
    popularFor: ["Shikara Ride", "Gulmarg Snow", "Dal Lake", "Tulip Garden"],
  },
  {
    id: "dest-kerala",
    name: "Kerala",
    tagline: "God's Own Country",
    state: "Kerala",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=80",
    startingPrice: 4499,
    rating: 4.8,
    reviewsCount: 11500,
    popularFor: ["Backwaters", "Munnar Tea Gardens", "Ayurveda", "Houseboats"],
  },
  {
    id: "dest-rajasthan",
    name: "Rajasthan",
    tagline: "Royal Heritage",
    state: "Rajasthan",
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1000&q=80",
    startingPrice: 3999,
    rating: 4.7,
    reviewsCount: 16400,
    popularFor: ["Forts & Palaces", "Desert Safari", "Puppet Dance", "Dal Baati Churma"],
  },
  {
    id: "dest-manali",
    name: "Manali",
    tagline: "Snow & Adventure",
    state: "Himachal Pradesh",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1000&q=80",
    startingPrice: 3499,
    rating: 4.8,
    reviewsCount: 13100,
    popularFor: ["Solang Valley", "Rohtang Pass", "Paragliding", "Cafe Hopping"],
  },
  {
    id: "dest-andaman",
    name: "Andaman",
    tagline: "Tropical Islands",
    state: "Andaman & Nicobar",
    image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1000&q=80",
    startingPrice: 7999,
    rating: 4.9,
    reviewsCount: 7400,
    popularFor: ["Scuba Diving", "Radhanagar Beach", "Cellular Jail", "Coral Reefs"],
  },
];
