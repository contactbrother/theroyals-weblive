import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState, useEffect } from "react";
import { Layout, Section, Ornament } from "@/components/site/Layout";
import { useRestaurant, useMenu, type MenuItem } from "@/hooks/useRestaurant";
import { formatPrice } from "@/lib/restaurant";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — The Royals · Mughlai & Awadhi Cuisine" },
      {
        name: "description",
        content:
          "Browse The Royals menu — biryanis, kebabs, curries and royal Mughlai preparations crafted in the nawabi tradition.",
      },
      { property: "og:title", content: "Menu — The Royals" },
      { property: "og:description", content: "Mughlai & Awadhi delicacies, slow-cooked the nawabi way." },
    ],
  }),
  component: MenuPage,
});


function MenuPage() {
  const { restaurant, loading: rLoading } = useRestaurant();
  const { categories, items, loading } = useMenu(restaurant?.id);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!active && categories.length) setActive(categories[0].id);
  }, [categories, active]);

  const grouped = useMemo(() => {
    const map = new Map<string, MenuItem[]>();
    for (const c of categories) map.set(c.id, []);
    for (const it of items) {
      if (it.category_id && map.has(it.category_id)) map.get(it.category_id)!.push(it);
    }
    return map;
  }, [categories, items]);

  return (
    <Layout>
      <Section className="text-center">
        <Ornament>Our Menu</Ornament>
        <h1 className="mt-6 text-5xl md:text-6xl">
          A royal <span className="text-gradient-gold italic">procession</span> of flavors
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-foreground/70 font-serif text-lg">
          Each dish is plated as it would be in the courts of Awadh — generous, perfumed, and
          unhurried. Ask our khansama for tonight's chef recommendations.
        </p>
      </Section>

      {(loading || rLoading) && (
        <Section className="text-center text-foreground/60">Polishing the brass…</Section>
      )}

      {!loading && !rLoading && categories.length === 0 && (
        <Section className="text-center text-foreground/60">
          Our menu is being refreshed. Please check back soon.
        </Section>
      )}

      {categories.length > 0 && (
        <>
          {/* Category nav */}
          <div className="sticky top-[72px] z-30 bg-background/90 backdrop-blur border-y border-gold/15">
            <div className="mx-auto max-w-7xl px-6 py-4 flex gap-2 overflow-x-auto no-scrollbar">
              {categories.map((c) => (
                <a
                  key={c.id}
                  href={`#cat-${c.id}`}
                  onClick={() => setActive(c.id)}
                  className={`whitespace-nowrap px-5 py-2 text-xs uppercase tracking-[0.2em] border transition ${
                    active === c.id
                      ? "border-gold text-gold"
                      : "border-transparent text-foreground/60 hover:text-gold"
                  }`}
                >
                  {c.name}
                </a>
              ))}
            </div>
          </div>

          <div className="mx-auto max-w-5xl px-6 py-16 space-y-20">
            {categories.map((cat) => {
              const list = grouped.get(cat.id) || [];
              if (!list.length) return null;
              return (
                <section key={cat.id} id={`cat-${cat.id}`} className="scroll-mt-40">
                  <div className="text-center mb-12">
                    <Ornament>{cat.name}</Ornament>
                    <h2 className="mt-4 text-3xl md:text-4xl">{cat.name}</h2>
                  </div>
                  <ul className="space-y-8">
                    {list.map((it) => (
                      <li key={it.id} className="flex gap-6 border-b border-gold/10 pb-8">
                        {it.image_url && (
                          <img
                            src={it.image_url}
                            alt={it.name}
                            loading="lazy"
                            className="w-28 h-28 md:w-32 md:h-32 object-cover border border-gold/20 flex-shrink-0"
                          />
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-baseline gap-4">
                            <h3 className="text-xl md:text-2xl text-foreground">{it.name}</h3>
                            <span className="flex-1 border-b border-dotted border-gold/30 mb-2" />
                            <div className="text-right">
                              {it.discount_price != null ? (
                                <div className="flex items-baseline gap-2">
                                  <span className="text-foreground/50 line-through text-sm">
                                    {formatPrice(it.price)}
                                  </span>
                                  <span className="text-gold text-lg font-medium">
                                    {formatPrice(it.discount_price)}
                                  </span>
                                </div>
                              ) : (
                                <span className="text-gold text-lg font-medium">
                                  {formatPrice(it.price)}
                                </span>
                              )}
                            </div>
                          </div>
                          {it.description && (
                            <p className="mt-2 text-foreground/65 font-serif italic">
                              {it.description}
                            </p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        </>
      )}
    </Layout>
  );
}
