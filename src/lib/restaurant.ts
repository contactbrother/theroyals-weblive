export const RESTAURANT_SLUG = "the-royals";
export const RESTAURANT_FALLBACK = {
  name: "The Royals",
  tagline: "Indulge. Savor. Reignite.",
  phone: "+971 56 402 0197",
  whatsapp: "+971 56 864 7442",
  email: "reservations@theroyals.ae",
  address: "Bank Street Building - 1A St - Al Mankhool - Dubai",
  mapsUrl: "https://maps.app.goo.gl/mqtEUS73W1KAwtWx7",
};

export const HOURS = [
  { day: "Monday – Thursday", time: "12:30 PM – 11:00 PM" },
  { day: "Friday – Sunday", time: "12:30 PM – 11:30 PM" },
];

export function digitsOnly(p?: string | null) {
  return (p || "").replace(/[^\d+]/g, "");
}

export function formatPrice(n: number | null | undefined) {
  if (n == null) return "";
  return `AED ${Number(n).toLocaleString("en-AE")}`;
}
