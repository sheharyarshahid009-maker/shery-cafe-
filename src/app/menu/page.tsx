"use client";

import { useCart, type CartCustomization } from "@/store/cart";
import MenuTabs, { useMenuData } from "@/components/MenuTabs";
import type { MenuItemDTO } from "@/components/MenuCard";
import { Loader2 } from "lucide-react";

export default function MenuPage() {
  const { items, categories, loading } = useMenuData();
  const addItem = useCart((s) => s.addItem);

  const handleAdd = (item: MenuItemDTO, customizations: CartCustomization[]) => {
    const delta = customizations.reduce((s, c) => s + c.priceDeltaCents, 0);
    addItem(
      {
        menuItemId: item.id,
        title: item.title,
        imageUrl: item.imageUrl ?? null,
        unitPriceCents: item.priceCents + delta,
        customizations,
        isAgeRestricted: item.isAgeRestricted,
      },
      1
    );
    document.dispatchEvent(new CustomEvent("shery:open-cart"));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-500">
          Our Menu
        </p>
        <h1 className="mt-3 font-display text-5xl font-bold leading-tight text-zinc-50 md:text-6xl">
          Eat, Sip & <span className="gold-text">Play</span>
        </h1>
        <div className="mt-5 flex items-center justify-center gap-3">
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold-500/70" />
          <span className="h-2 w-2 rotate-45 bg-gold-500" />
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold-500/70" />
        </div>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-zinc-400">
          Sheesha lounge items are strictly 18+. Play-area items are bookable
          hourly — reserve your slot after adding to cart or via the Reserve
          page.
        </p>
      </div>

      <div className="mt-10">
        {loading ? (
          <div className="grid place-items-center gap-3 py-24">
            <Loader2 className="h-8 w-8 animate-spin text-gold-500" />
            <p className="text-sm text-zinc-500">Loading menu…</p>
          </div>
        ) : (
          <MenuTabs items={items} categories={categories} onAdd={handleAdd} />
        )}
      </div>
    </div>
  );
}