import { Link } from "@tanstack/react-router";
import { useRestaurant } from "@/hooks/useRestaurant";
import { HOURS, RESTAURANT_FALLBACK } from "@/lib/restaurant";

export function Footer() {
  const { restaurant } = useRestaurant();
  return (
    <footer className="mt-24 border-t border-gold/20 bg-ink/60">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <h3 className="font-display text-gold text-2xl tracking-[0.25em]">THE ROYALS</h3>
          <p className="mt-4 font-serif text-lg text-foreground/80 max-w-md italic">
            Indulge. Savor. Reignite. A nawabi tribute to the kitchens of old Lucknow.
          </p>
        </div>
        <div>
          <h4 className="text-gold text-xs uppercase tracking-[0.25em] mb-4">Visit</h4>
          <a
            href={RESTAURANT_FALLBACK.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-foreground/70 hover:text-gold whitespace-pre-line block"
          >
            {restaurant?.address || RESTAURANT_FALLBACK.address}
          </a>
          <p className="text-sm text-foreground/70 mt-3">
            Call: <a href={`tel:${RESTAURANT_FALLBACK.phone}`} className="hover:text-gold">{restaurant?.phone || RESTAURANT_FALLBACK.phone}</a>
          </p>
          <p className="text-sm text-foreground/70">
            WhatsApp: <a href={`https://wa.me/${RESTAURANT_FALLBACK.whatsapp.replace(/[^\d]/g, "")}`} target="_blank" rel="noopener noreferrer" className="hover:text-gold">{RESTAURANT_FALLBACK.whatsapp}</a>
          </p>
          <p className="text-sm text-foreground/70 mt-1">{restaurant?.email || RESTAURANT_FALLBACK.email}</p>
        </div>
        <div>
          <h4 className="text-gold text-xs uppercase tracking-[0.25em] mb-4">Hours</h4>
          <ul className="space-y-2 text-sm text-foreground/70">
            {HOURS.map((h) => (
              <li key={h.day}>
                <span className="block text-foreground/90">{h.day}</span>
                <span>{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-gold/10">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-foreground/50">
          <p>© {new Date().getFullYear()} The Royals. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/menu" className="hover:text-gold">Menu</Link>
            <Link to="/about" className="hover:text-gold">About</Link>
            <Link to="/contact" className="hover:text-gold">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
