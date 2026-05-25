// Placeholder data — wire to real API later.

export type Mech = {
  id: number;
  name: string;
  initials: string;
  type: "individual" | "garage";
  isVerified: boolean;
  isOnline: boolean;
  rating: number;
  reviewCount: number;
  /** Median minutes to first reply when online. */
  responseMinutes: number;
  /** Estimated minutes to physically arrive. */
  etaMinutes: number;
  distanceKm: number;
  area: string;
  specialties: string[];
  bio: string;
  phone: string;
};

export type Vehicle = {
  id: number;
  make: string;
  model: string;
  year: number;
  plate: string;
  color: string;
};

export type ServiceRequest = {
  id: number;
  mechId: number;
  mechName: string;
  mechInitials: string;
  category: string;
  description: string;
  vehicle: string;
  status: "pending" | "accepted" | "declined" | "expired";
  sentAt: string;
};

export const SERVICE_CATEGORIES = [
  "Flat Tyre",
  "Battery",
  "Engine",
  "Brakes",
  "Suspension",
  "Electrical",
  "Cooling System",
  "Transmission",
  "Body Work",
  "Oil Change",
  "Tow Service",
  "Diagnostics",
  "Other",
];

export const MOCK_MECHS: Mech[] = [
  {
    id: 1,
    name: "James Mwangi",
    initials: "JM",
    type: "individual",
    isVerified: true,
    isOnline: true,
    rating: 4.9,
    reviewCount: 127,
    responseMinutes: 2,
    etaMinutes: 4,
    distanceKm: 1.2,
    area: "Westlands",
    specialties: ["Flat Tyre", "Brakes", "Suspension"],
    bio: "Mobile mechanic with 8 years on Nairobi roads. I bring tools to you — no tow needed for tyres, brakes or suspension work.",
    phone: "+254712345678",
  },
  {
    id: 2,
    name: "Wanjiku Auto Garage",
    initials: "WA",
    type: "garage",
    isVerified: true,
    isOnline: true,
    rating: 4.8,
    reviewCount: 89,
    responseMinutes: 5,
    etaMinutes: 9,
    distanceKm: 2.4,
    area: "Kilimani",
    specialties: ["Engine", "Electrical", "Diagnostics"],
    bio: "Full-service garage on Argwings Kodhek Road. Specialised in Toyota, Subaru and Nissan engine work. Pickup available.",
    phone: "+254723456789",
  },
  {
    id: 3,
    name: "Peter Otieno",
    initials: "PO",
    type: "individual",
    isVerified: true,
    isOnline: false,
    rating: 4.7,
    reviewCount: 64,
    responseMinutes: 8,
    etaMinutes: 13,
    distanceKm: 3.1,
    area: "South B",
    specialties: ["Battery", "Electrical"],
    bio: "Battery jumpstart, replacement, and full electrical diagnostics. Bring my own charger.",
    phone: "+254734567890",
  },
  {
    id: 4,
    name: "Auto Heroes Workshop",
    initials: "AH",
    type: "garage",
    isVerified: false,
    isOnline: true,
    rating: 4.6,
    reviewCount: 31,
    responseMinutes: 12,
    etaMinutes: 18,
    distanceKm: 4.7,
    area: "Industrial Area",
    specialties: ["Body Work", "Suspension", "Cooling System"],
    bio: "Body work and major repairs. Loaner cars available for jobs over 24 hrs.",
    phone: "+254745678901",
  },
  {
    id: 5,
    name: "Sarah Njeri",
    initials: "SN",
    type: "individual",
    isVerified: true,
    isOnline: true,
    rating: 4.9,
    reviewCount: 53,
    responseMinutes: 3,
    etaMinutes: 21,
    distanceKm: 5.2,
    area: "Karen",
    specialties: ["Oil Change", "Diagnostics", "Transmission"],
    bio: "Servicing and diagnostics. Good with hybrids — Prius, Corolla, CHR.",
    phone: "+254756789012",
  },
  {
    id: 6,
    name: "Kim's Mobile Mechanics",
    initials: "KM",
    type: "individual",
    isVerified: true,
    isOnline: true,
    rating: 4.5,
    reviewCount: 28,
    responseMinutes: 4,
    etaMinutes: 27,
    distanceKm: 6.8,
    area: "Embakasi",
    specialties: ["Tow Service", "Battery", "Flat Tyre"],
    bio: "Tow truck + roadside assistance, 24/7. Covers most of Nairobi.",
    phone: "+254767890123",
  },
];

export const MOCK_VEHICLES: Vehicle[] = [
  {
    id: 1,
    make: "Toyota",
    model: "Probox",
    year: 2018,
    plate: "KCB 123A",
    color: "White",
  },
];

export const MOCK_REQUESTS: ServiceRequest[] = [
  {
    id: 101,
    mechId: 1,
    mechName: "James Mwangi",
    mechInitials: "JM",
    category: "Flat Tyre",
    description:
      "Front-left tyre punctured. I'm parked along Outer Ring Road near Pipeline.",
    vehicle: "Toyota Probox · KCB 123A",
    status: "accepted",
    sentAt: "2 hours ago",
  },
  {
    id: 102,
    mechId: 3,
    mechName: "Peter Otieno",
    mechInitials: "PO",
    category: "Battery",
    description: "Car won't start, needs a jump.",
    vehicle: "Toyota Probox · KCB 123A",
    status: "declined",
    sentAt: "Yesterday",
  },
  {
    id: 103,
    mechId: 2,
    mechName: "Wanjiku Auto Garage",
    mechInitials: "WA",
    category: "Diagnostics",
    description: "Engine warning light came on this morning.",
    vehicle: "Toyota Probox · KCB 123A",
    status: "pending",
    sentAt: "10 min ago",
  },
];
