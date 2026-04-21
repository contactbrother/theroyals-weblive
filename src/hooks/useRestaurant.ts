import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { RESTAURANT_SLUG } from "@/lib/restaurant";

export type Restaurant = {
  id: string;
  name: string;
  slug: string;
  phone: string | null;
  email: string | null;
  address: string | null;
  logo_url: string | null;
  cover_image_url: string | null;
};

export type Category = {
  id: string;
  name: string;
  sort_order: number | null;
};

export type MenuItem = {
  id: string;
  category_id: string | null;
  name: string;
  description: string | null;
  price: number | null;
  discount_price: number | null;
  image_url: string | null;
  sort_order: number | null;
};

export function useRestaurant() {
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const { data } = await supabase
          .from("restaurants")
          .select("id,name,slug,phone,email,address,logo_url,cover_image_url")
          .eq("slug", RESTAURANT_SLUG)
          .eq("is_active", true)
          .maybeSingle();
        if (alive) setRestaurant((data as Restaurant) ?? null);
      } catch {
        if (alive) setRestaurant(null);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, []);

  return { restaurant, loading };
}

export function useMenu(restaurantId: string | undefined) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!restaurantId) return;
    let alive = true;
    (async () => {
      setLoading(true);
      try {
        const [catsRes, itemsRes] = await Promise.all([
          supabase
            .from("categories")
            .select("id,name,sort_order")
            .eq("restaurant_id", restaurantId)
            .eq("is_active", true)
            .order("sort_order", { ascending: true }),
          supabase
            .from("menu_items")
            .select("id,category_id,name,description,price,discount_price,image_url,sort_order")
            .eq("restaurant_id", restaurantId)
            .eq("is_available", true)
            .order("sort_order", { ascending: true }),
        ]);
        if (alive) {
          setCategories((catsRes.data as Category[]) ?? []);
          setItems((itemsRes.data as MenuItem[]) ?? []);
        }
      } catch {
        if (alive) { setCategories([]); setItems([]); }
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, [restaurantId]);

  return { categories, items, loading };
}
