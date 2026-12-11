"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  CalendarCheck,
  Clock,
  Coffee,
  Flame,
  Gamepad2,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1800&q=80)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/75 via-ink-950/80 to-ink-950" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-4 py-28 text-center sm:px-6 md:py-40">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass mb-6 flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-widest text-gold-400"
        >
          <Sparkles className="h-4 w-4" />
          Premium Cafe & Lounge
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-4xl font-display text-5xl font-bold leading-tight tracking-tight text-white md:text-7xl"
        >
          Shery Cafe: <span className="gold-text">Taste</span>,{" "}
          <span className="gold-text">Vibe</span> &{" "}
          <span className="gold-text">Entertainment</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 md:text-lg"
        >
          Gourmet food, specialty coffee, a premium sheesha lounge and a
          full gaming arena — all under one roof, open till 2 AM.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <Link href="/menu" className="btn-gold">
            <ShoppingBag className="h-5 w-5" /> Order Online
          </Link>
          <Link href="/book" className="btn-ghost">
            <CalendarCheck className="h-5 w-5" /> Reserve a Table
          </Link>
          <Link href="/menu" className="btn-ghost">
            <Flame className="h-5 w-5" /> Explore Menu
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-zinc-400"
        >
          <span className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-gold-500" /> Open till 2 AM
          </span>
          <span className="flex items-center gap-2">
            <Gamepad2 className="h-4 w-4 text-gold-500" /> PS5 · VR · Snooker
          </span>
          <span className="flex items-center gap-2">
            <Coffee className="h-4 w-4 text-gold-500" /> Specialty Coffee
          </span>
        </motion.div>
      </div>
    </section>
  );
}