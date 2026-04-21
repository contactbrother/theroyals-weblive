import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, Section, Ornament } from "@/components/site/Layout";
import { useRestaurant } from "@/hooks/useRestaurant";
import heroImg from "@/assets/hero-feast.jpg";
import biryaniImg from "@/assets/dish-biryani.jpg";
import kebabImg from "@/assets/dish-kebab.jpg";
import interiorImg from "@/assets/interior.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Royals — Royal Mughlai & Awadhi Fine Dining" },
      {
        name: "description",
        content:
          "An ode to nawabi heritage. Slow-cooked dum biryani, galouti kebabs and royal Mughlai feasts at The Royals. Reserve a table.",
      },
      { property: "og:title", content: "The Royals — Royal Mughlai Fine Dining" },
      { property: "og:description", content: "Indulge. Savor. Reignite. A nawabi tribute to the kitchens of old Lucknow." },
      { property: "og:image", content: heroImg },
      { name: "twitter:image", content: heroImg },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { restaurant } = useRestaurant();
  const phone = restaurant?.phone;

  return (
    <Layout>
      {/* Hero */}
      <section className="relative isolate overflow-hidden hero-vignette">
        <img
          src={restaurant?.cover_image_url || heroImg}
          alt="A royal Mughlai feast"
          className="absolute inset-0 w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 pt-32 pb-40 md:pt-44 md:pb-56">
          <div className="max-w-3xl reveal">
            <Ornament>Lucknowi · Mughlai · Awadhi</Ornament>
            <h1 className="mt-6 font-serif text-5xl md:text-7xl leading-[1.05] text-foreground">
              Where the Nawabs<br />
              <span className="text-gradient-gold italic">still dine.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg md:text-xl text-foreground/80 font-serif">
              Indulge. Savor. Reignite. An evening at The Royals is a slow procession through
              royal kitchens — saffron-laced dum, melt-on-tongue kebabs, and the warmth of
              nawabi hospitality.
            </p>
            <div className="mt-10 flex flex-wrap gap-4 reveal reveal-delay-2">
              <Link
                to="/contact"
                className="px-8 py-4 gradient-gold text-primary-foreground text-xs uppercase tracking-[0.25em] font-medium shadow-royal hover:opacity-90 transition"
              >
                Reserve a Table
              </Link>
              <Link
                to="/menu"
                className="px-8 py-4 border border-gold text-gold text-xs uppercase tracking-[0.25em] hover:bg-gold/10 transition"
              >
                Explore the Menu
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Heritage */}
      <Section>
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <Ornament>Our Heritage</Ornament>
            <h2 className="mt-6 text-4xl md:text-5xl text-foreground">
              A century of <em className="text-gold not-italic font-serif">royal flavors,</em> served by candlelight.
            </h2>
            <p className="mt-6 text-foreground/75 font-serif text-lg leading-relaxed">
              Born of the bawarchi-khanas of old Awadh, The Royals is a tribute to the patient
              craft of Mughlai cuisine — meats marinated for days, rice perfumed with kewra,
              spices ground at dawn. Every dish is a chapter from a kitchen that once cooked
              for kings.
            </p>
            <Link
              to="/about"
              className="mt-8 inline-block text-gold uppercase tracking-[0.25em] text-xs border-b border-gold/40 pb-1 hover:border-gold"
            >
              Read our story →
            </Link>
          </div>
          <div className="relative">
            <img
              src={interiorImg}
              alt="The Royals dining hall"
              loading="lazy"
              width={1600}
              height={1024}
              className="w-full h-[480px] object-cover shadow-royal"
            />
            <div className="absolute -bottom-6 -right-6 hidden md:block w-40 h-40 border border-gold/40" />
          </div>
        </div>
      </Section>

      {/* Signature dishes */}
      <Section className="border-t border-gold/10">
        <div className="text-center max-w-2xl mx-auto">
          <Ornament>Signature Creations</Ornament>
          <h2 className="mt-6 text-4xl md:text-5xl">The dishes they remember us by</h2>
          <p className="mt-4 text-foreground/70 font-serif text-lg">
            A handful of preparations passed down through generations of khansamas.
          </p>
        </div>
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {[
            { img: biryaniImg, title: "Dum Biryani", note: "Sealed in copper, cooked in steam, opened at your table." },
            { img: kebabImg, title: "Galouti Kebab", note: "121 spices. A kebab so soft it dissolves on the tongue." },
            { img: heroImg, title: "Shahi Thali", note: "A royal procession of nine preparations, served in brass." },
          ].map((d) => (
            <article key={d.title} className="group">
              <div className="overflow-hidden border border-gold/20">
                <img
                  src={d.img}
                  alt={d.title}
                  loading="lazy"
                  width={1024}
                  height={1280}
                  className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-6 text-2xl text-gold">{d.title}</h3>
              <p className="mt-2 text-foreground/70 font-serif">{d.note}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* Dining experience */}
      <section className="relative isolate overflow-hidden">
        <img src={interiorImg} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/85 to-background" />
        <Section className="relative">
          <div className="max-w-3xl mx-auto text-center">
            <Ornament>The Experience</Ornament>
            <h2 className="mt-6 text-4xl md:text-5xl">
              Lantern light. Brass thalis.<br />
              <span className="text-gradient-gold italic">A slow, royal evening.</span>
            </h2>
            <p className="mt-6 text-foreground/75 font-serif text-lg leading-relaxed">
              Step beneath the carved arches and let the world fall away. Live ghazals on
              Friday evenings. Attar-scented finger bowls. Service that remembers your name.
              The Royals isn't a meal — it's a memory in the making.
            </p>
          </div>
        </Section>
      </section>

      {/* Testimonials */}
      <Section className="border-t border-gold/10">
        <div className="text-center">
          <Ornament>Whispers from Our Guests</Ornament>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-8">
          {[
            { q: "The biryani arrived sealed in dough. They cracked it at the table. I have not stopped thinking about that moment.", a: "Aarav M." },
            { q: "An evening here feels stolen from another century. The galouti kebab alone is worth the journey.", a: "Sana K." },
            { q: "We came for our anniversary. We left feeling like royalty.", a: "Rohan & Priya" },
          ].map((t) => (
            <figure key={t.a} className="border border-gold/20 p-8 bg-card/40">
              <blockquote className="font-serif italic text-lg text-foreground/85 leading-relaxed">
                "{t.q}"
              </blockquote>
              <figcaption className="mt-6 text-xs uppercase tracking-[0.25em] text-gold">— {t.a}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* Final CTA */}
      <Section>
        <div className="border border-gold/30 px-8 py-16 md:p-20 text-center bg-gradient-to-br from-burgundy/40 to-transparent">
          <Ornament>Plan Your Visit</Ornament>
          <h2 className="mt-6 text-4xl md:text-5xl">An evening fit for royalty awaits.</h2>
          <p className="mt-4 max-w-xl mx-auto text-foreground/75 font-serif text-lg">
            Reservations are recommended, especially on weekends. Our concierge will craft an
            evening tailored to the occasion.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="px-8 py-4 gradient-gold text-primary-foreground text-xs uppercase tracking-[0.25em] shadow-royal"
            >
              Reserve a Table
            </Link>
            {phone && (
              <a
                href={`tel:${phone}`}
                className="px-8 py-4 border border-gold text-gold text-xs uppercase tracking-[0.25em] hover:bg-gold/10"
              >
                Call {phone}
              </a>
            )}
          </div>
        </div>
      </Section>
    </Layout>
  );
}
