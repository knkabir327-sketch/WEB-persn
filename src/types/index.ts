export type MenuCategory =
  | "all"
  | "bakes"
  | "tartines"
  | "brunch"
  | "mains"
  | "beverages"
  | "desserts";

export interface MenuItem {
  id: string;
  category: "bakes" | "tartines" | "brunch" | "mains" | "beverages" | "desserts";
  title: string;
  frenchTitle?: string;
  description: string;
  tastingNotes?: string;
  price: number;
  image: string;
  tags: ("Vegetarian" | "Eggless" | "Chef Special" | "Floral Infusion" | "Signature" | "Gluten-Free")[];
  pairingRecommendation?: string;
  calories?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "conservatory" | "dining" | "patio" | "beverages" | "pastry";
  image: string;
  caption: string;
  instagramTag: string;
  aspect?: "portrait" | "landscape" | "square";
}

export interface ReservationData {
  fullName: string;
  phone: string;
  guests: string;
  date: string;
  timeSlot: string;
  seatingArea: "conservatory" | "garden" | "rose-lounge";
  occasion: string;
  specialRequests?: string;
}
