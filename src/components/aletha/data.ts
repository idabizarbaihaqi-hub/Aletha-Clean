export const IMG = {
  cleaner:
    "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=70",
  room: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=70",
  cleaning:
    "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=800&q=70",
  avatarW:
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=70",
  avatarM:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=70",
};

export type Service = {
  id: string;
  name: string;
  short: string;
  price: number;
  old: number;
  rating: number;
  reviews: string;
  icon: string;
  img: string;
};

export const services: Service[] = [
  {
    id: "rumah",
    name: "Cleaning Rumah",
    short: "Cleaning\nRumah",
    price: 150000,
    old: 200000,
    rating: 4.8,
    reviews: "12.5rb",
    icon: "home",
    img: IMG.cleaning,
  },
  {
    id: "kost",
    name: "Cleaning Kost",
    short: "Cleaning\nKost",
    price: 75000,
    old: 100000,
    rating: 4.7,
    reviews: "8.1rb",
    icon: "building",
    img: IMG.cleaner,
  },
  {
    id: "apartemen",
    name: "Cleaning Apartemen",
    short: "Cleaning\nApartemen",
    price: 175000,
    old: 220000,
    rating: 4.8,
    reviews: "6.2rb",
    icon: "building2",
    img: IMG.room,
  },
  {
    id: "kamar-mandi",
    name: "Cleaning Kamar Mandi",
    short: "Cleaning\nKamar Mandi",
    price: 90000,
    old: 120000,
    rating: 4.6,
    reviews: "4.4rb",
    icon: "bath",
    img: IMG.cleaning,
  },
  {
    id: "sofa",
    name: "Cleaning Sofa",
    short: "Cleaning\nSofa",
    price: 120000,
    old: 160000,
    rating: 4.8,
    reviews: "5.0rb",
    icon: "sofa",
    img: IMG.room,
  },
  {
    id: "kasur",
    name: "Cleaning Kasur",
    short: "Cleaning\nKasur",
    price: 110000,
    old: 150000,
    rating: 4.7,
    reviews: "3.9rb",
    icon: "bed",
    img: IMG.room,
  },
  {
    id: "dapur",
    name: "Cleaning Dapur",
    short: "Cleaning\nDapur",
    price: 100000,
    old: 130000,
    rating: 4.7,
    reviews: "3.1rb",
    icon: "cooking",
    img: IMG.cleaner,
  },
  {
    id: "general",
    name: "General Cleaning",
    short: "General\nCleaning",
    price: 250000,
    old: 320000,
    rating: 4.9,
    reviews: "9.7rb",
    icon: "grid",
    img: IMG.cleaning,
  },
];

export const rupiah = (n: number) => "Rp " + n.toLocaleString("id-ID");

export const sampleOrder = {
  id: "AC20261205",
  service: "Cleaning Rumah",
  date: "Sab, 06 Des 2026",
  time: "09:00 - 11:00",
  address: "Jl. Melati No. 12, Bandung",
  total: 150000,
  officer: { name: "Budi Santoso", rating: 4.9, phone: "0812-3456-7890", avatar: IMG.avatarM },
};

export const timeline = [
  { label: "Menerima Order", time: "06 Des, 08:20" },
  { label: "Menuju Lokasi", time: "06 Des, 08:45" },
  { label: "Tiba di Lokasi", time: "" },
  { label: "Mulai Pekerjaan", time: "" },
  { label: "Selesai", time: "" },
];

export function roleFromEmail(email: string): "admin" | "petugas" | "pelanggan" {
  const e = email.trim().toLowerCase();
  if (e.startsWith("admin")) return "admin";
  if (e.startsWith("petugas")) return "petugas";
  return "pelanggan";
}
