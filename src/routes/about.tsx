import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, Section, Ornament } from "@/components/site/Layout";
import interiorImg from "@/assets/interior.jpg";
import heroImg from "@/assets/hero-feast.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — The Royals · A Mughlai Heritage" },
      {
        name: "description",
        content:
          "The story of The Royals — a tribute to the bawarchi-khanas of Awadh, where Mughlai cuisine is preserved as craft and ceremony.",
      },
      { property: "og:title", content: "About The Royals" },
      { property: "og:description", content: "A nawabi tribute to the kitchens of old Lucknow." },
      { property: "og:image", content: interiorImg },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <Layout>
      <section className="relative isolate overflow-hidden hero-vignette">
        <img src={interiorImg} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-32 md:py-44 text-center">
          <Ornament>Our Story</Ornament>
          <h1 className="mt-6 text-5xl md:text-7xl">
            A tribute to the <span className="text-gradient-gold italic">nawabi table.</span>
          </h1>
        </div>
      </section>

      <Section>
        <div className="max-w-3xl mx-auto space-y-8 font-serif text-lg leading-relaxed text-foreground/80">
          <p>
            The Royals was born of a quiet obsession — a longing to preserve a way of cooking
            that the world is fast forgetting. In the bawarchi-khanas of Lucknow, food was
            never rushed. A korma simmered for hours. A biryani was sealed under dough and
            allowed to find itself in steam. Spices were not measured; they were felt.
          </p>
          <p>
            We built The Royals to honor that patience. Our khansamas were trained by elders
            who served in royal homes. Our copper handis are commissioned from a single
            family in Moradabad. Our saffron travels from Pampore, our kewra from Ganjam.
            Every shortcut has been refused.
          </p>
          <p>
            What you taste here is not innovation. It is restoration — the unhurried,
            extravagant cuisine of the nawabs, returned to the table exactly as it was meant
            to be.
          </p>
        </div>
      </Section>

      <Section className="border-t border-gold/10">
        <div className="grid md:grid-cols-3 gap-10">
          {[
            { t: "Heritage", d: "Recipes drawn from the Awadhi royal kitchens, preserved generation to generation." },
            { t: "Craft", d: "Slow marination. Sealed dum cooking. Hand-ground masalas. No corner is cut." },
            { t: "Hospitality", d: "Service in the nawabi tradition — attentive, warm, and quietly grand." },
          ].map((p) => (
            <div key={p.t} className="border border-gold/20 p-8">
              <h3 className="text-2xl text-gold">{p.t}</h3>
              <p className="mt-3 text-foreground/70 font-serif">{p.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <img src={heroImg} alt="A royal feast" loading="lazy" className="w-full h-[480px] object-cover shadow-royal" />
          <div>
            <Ornament>Indulge. Savor. Reignite.</Ornament>
            <h2 className="mt-6 text-4xl md:text-5xl">A meal here is a memory.</h2>
            <p className="mt-6 text-foreground/75 font-serif text-lg">
              We invite you to dine the way kings once did — slowly, attentively, with the people
              you love. Bring an appetite. Leave with a story.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-block px-8 py-4 gradient-gold text-primary-foreground text-xs uppercase tracking-[0.25em] shadow-royal"
            >
              Plan Your Visit
            </Link>
          </div>
        </div>
      </Section>
    </Layout>
  );
}
