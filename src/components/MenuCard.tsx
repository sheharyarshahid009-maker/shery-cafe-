"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Flame, Plus, Star } from "lucide-react";
import { formatPKR } from "@/lib/format";

export interface MenuItemDTO {
  id: string;
  title: string;
  slug: string;
  description: string;
  priceCents: number;
  imageUrl?: string | null;
  tags: string[];
  spiceLevel?: number | null;
  isAgeRestricted: boolean;
  category: { name: string; slug: string };
  customizationOptions?: unknown;
}

export default function MenuCard({
  item,
  onAdd,
  index = 0,
}: {
  item: MenuItemDTO;
  onAdd: (item: MenuItemDTO) => void;
  index?: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: (index % 4) * 0.06 }}
      className="glass group overflow-hidden transition-all duration-300 hover:border-gold-500/40 hover:shadow-glow"
    >
      <div className="relative h-52 w-full overflow-hidden">
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.title}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : (
          <div className="grid h-full w-full place-items-center bg-ink-800 text-zinc-600">
            No image
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {item.tags.map((t) => (
            <span
              key={t}
              className="flex items-center gap-1 rounded-full bg-gradient-to-r from-gold-600 to-gold-400 px-2.5 py-1 text-[11px] font-bold text-ink-950 shadow-glow-sm"
            >
              <Star className="h-3 w-3 fill-ink-950" /> {t}
            </span>
          ))}
          {item.isAgeRestricted && (
            <span className="rounded-full bg-red-950/90 px-2.5 py-1 text-[11px] font-bold text-red-300 backdrop-blur">
              18+
            </span>
          )}
        </div>
      </div>

      <div className="p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-500">
          {item.category.name}
        </p>
        <div className="mt-1 flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-bold leading-snug text-zinc-50">
            {item.title}
          </h3>
          {item.spiceLevel ? (
            <span
              className="flex shrink-0 items-center gap-0.5 pt-1"
              title={`Spice level ${item.spiceLevel}/3`}
            >
              {Array.from({ length: 3 }).map((_, i) => (
                <Flame
                  key={i}
                  className={`h-3.5 w-3.5 ${
                    i < (item.spiceLevel ?? 0)
                      ? "fill-red-500 text-red-500"
                      : "text-zinc-700"
                  }`}
                />
              ))}
            </span>
          ) : null}
        </div>
        <p className="mt-1.5 line-clamp-2 min-h-[2.5rem] text-sm leading-relaxed text-zinc-400">
          {item.description}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-4">
          <span className="gold-text font-display text-xl font-bold">
            {formatPKR(item.priceCents)}
          </span>
          <button
            onClick={() => onAdd(item)}
            className="btn-gold px-4 py-2 text-sm"
          >
            <Plus className="h-4 w-4" /> Add
          </button>
        </div>
      </div>
    </motion.article>
  );
}