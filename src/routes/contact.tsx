import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, MessageCircle, MapPin, Mail, Clock } from "lucide-react";
import { Layout, Section, Ornament } from "@/components/site/Layout";
import { useRestaurant } from "@/hooks/useRestaurant";
import { HOURS, digitsOnly, RESTAURANT_FALLBACK } from "@/lib/restaurant";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Reservations — The Royals" },
      {
        name: "description",
        content:
          "Reserve your table at The Royals. Call us, message on WhatsApp, or plan your visit to our nawabi dining hall.",
      },
      { property: "og:title", content: "Contact The Royals" },
      { property: "og:description", content: "Reserve a table for a royal Mughlai evening." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { restaurant } = useRestaurant();
  const phone = restaurant?.phone || RESTAURANT_FALLBACK.phone;
  const whatsapp = RESTAURANT_FALLBACK.whatsapp;
  const wa = digitsOnly(whatsapp);
  const email = restaurant?.email || RESTAURANT_FALLBACK.email;
  const address = restaurant?.address || RESTAURANT_FALLBACK.address;
  const mapsQuery = encodeURIComponent(address || "The Royals Restaurant");

  // Reservation form state
  const [name, setName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [guests, setGuests] = useState("2");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");

  function handleReserve(e: React.FormEvent) {
    e.preventDefault();
    const lines = [
      `*New Reservation Request — The Royals*`,
      ``,
      `*Name:* ${name}`,
      `*Phone:* ${guestPhone}`,
      `*Guests:* ${guests}`,
      `*Date:* ${date}`,
      `*Time:* ${time}`,
      notes ? `*Notes:* ${notes}` : ``,
    ].filter(Boolean);
    const text = encodeURIComponent(lines.join("\n"));
    const number = wa.replace(/^\+/, "");
    window.open(`https://wa.me/${number}?text=${text}`, "_blank", "noopener,noreferrer");
  }

  return (
    <Layout>
      <Section className="text-center">
        <Ornament>Reservations</Ornament>
        <h1 className="mt-6 text-5xl md:text-6xl">
          Plan your <span className="text-gradient-gold italic">royal evening</span>
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-foreground/70 font-serif text-lg">
          We hold a limited number of tables each evening to ensure every guest receives the
          attention they deserve. Reach out — our concierge will be delighted to assist.
        </p>
      </Section>

      <Section className="pt-0">
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact actions — appears second on mobile, first on desktop */}
          <div className="space-y-4 order-2 lg:order-1">
            <a
              href={`tel:${phone}`}
              className="group flex items-center gap-5 border border-gold/30 p-6 hover:bg-gold/5 transition"
            >
              <Phone className="text-gold" />
              <div>
                <div className="text-xs uppercase tracking-[0.25em] text-foreground/60">Call us</div>
                <div className="text-xl text-foreground">{phone}</div>
              </div>
            </a>
            <a
              href={`https://wa.me/${wa.replace(/^\+/, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-5 border border-gold/30 p-6 hover:bg-gold/5 transition"
            >
              <MessageCircle className="text-gold" />
              <div>
                <div className="text-xs uppercase tracking-[0.25em] text-foreground/60">WhatsApp</div>
                <div className="text-xl text-foreground">{whatsapp}</div>
              </div>
            </a>
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-5 border border-gold/30 p-6 hover:bg-gold/5 transition"
            >
              <Mail className="text-gold" />
              <div>
                <div className="text-xs uppercase tracking-[0.25em] text-foreground/60">Email</div>
                <div className="text-xl text-foreground">{email}</div>
              </div>
            </a>
            <a
              href={RESTAURANT_FALLBACK.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-5 border border-gold/30 p-6 hover:bg-gold/5 transition"
            >
              <MapPin className="text-gold flex-shrink-0 mt-1" />
              <div>
                <div className="text-xs uppercase tracking-[0.25em] text-foreground/60">Visit us</div>
                <div className="text-lg text-foreground mt-1">{address}</div>
                <div className="text-xs text-gold/80 mt-2 uppercase tracking-[0.2em]">Open in Google Maps →</div>
              </div>
            </a>

            <div className="border border-gold/30 p-6">
              <div className="flex items-center gap-3 text-gold">
                <Clock className="size-4" />
                <div className="text-xs uppercase tracking-[0.25em]">Hours</div>
              </div>
              <ul className="mt-4 space-y-2 text-foreground/80">
                {HOURS.map((h) => (
                  <li key={h.day} className="flex justify-between gap-4 font-serif">
                    <span>{h.day}</span>
                    <span className="text-foreground/60">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Reservation form (WhatsApp) — appears first on mobile, second on desktop */}
          <div className="order-1 lg:order-2 border border-gold/30 p-8 bg-card/40">
            <Ornament>Reserve a Table</Ornament>
            <h2 className="mt-4 text-2xl md:text-3xl">Send us your request</h2>
            <p className="mt-2 text-sm text-foreground/65 font-serif italic">
              Fill in the details — we'll open WhatsApp with your reservation pre-filled.
            </p>

            <form onSubmit={handleReserve} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-[0.25em] text-foreground/60 mb-2">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-transparent border border-gold/30 px-4 py-3 text-foreground focus:border-gold focus:outline-none transition"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.25em] text-foreground/60 mb-2">
                  Phone Number
                </label>
                <input
                  required
                  type="tel"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  className="w-full bg-transparent border border-gold/30 px-4 py-3 text-foreground focus:border-gold focus:outline-none transition"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs uppercase tracking-[0.25em] text-foreground/60 mb-2">
                    Guests
                  </label>
                  <input
                    required
                    type="number"
                    min={1}
                    max={30}
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full bg-transparent border border-gold/30 px-4 py-3 text-foreground focus:border-gold focus:outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.25em] text-foreground/60 mb-2">
                    Date
                  </label>
                  <input
                    required
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-transparent border border-gold/30 px-4 py-3 text-foreground focus:border-gold focus:outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.25em] text-foreground/60 mb-2">
                    Time
                  </label>
                  <input
                    required
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-transparent border border-gold/30 px-4 py-3 text-foreground focus:border-gold focus:outline-none transition"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.25em] text-foreground/60 mb-2">
                  Special Requests
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Anniversary, dietary preferences, seating…"
                  className="w-full bg-transparent border border-gold/30 px-4 py-3 text-foreground focus:border-gold focus:outline-none transition font-serif"
                />
              </div>
              <button
                type="submit"
                className="w-full mt-2 px-8 py-4 gradient-gold text-primary-foreground text-xs uppercase tracking-[0.25em] font-medium shadow-royal hover:opacity-90 transition flex items-center justify-center gap-3"
              >
                <MessageCircle className="size-4" />
                Send via WhatsApp
              </button>
            </form>
          </div>
        </div>

        {/* Map */}
        <div className="mt-10 border border-gold/30 overflow-hidden min-h-[420px]">
          <iframe
            title="The Royals location"
            src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
            className="w-full h-full min-h-[420px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </Section>
    </Layout>
  );
}
