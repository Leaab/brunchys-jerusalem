"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  categoryFilters,
  products,
  type CategoryFilter,
} from "@/data/products";
import ProductCard from "./ProductCard";
import { clsx } from "clsx";

export default function ProductsSection() {
  const [filter, setFilter] = useState<CategoryFilter>("Tous");

  const filtered =
    filter === "Tous"
      ? products
      : products.filter((p) => p.category === filter);

  return (
    <section id="nos-box" className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="font-serif text-3xl text-[#1F1B18] sm:text-4xl">
            Nos box gourmandes
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#766A61]">
            Choisissez votre box, ajoutez au panier, puis validez votre
            commande directement sur WhatsApp.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {categoryFilters.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={clsx(
                "rounded-full px-5 py-2.5 text-sm font-medium transition-all",
                filter === cat
                  ? "bg-[#8B6F5A] text-[#FFFDF9] shadow-md"
                  : "bg-[#FFFDF9] text-[#766A61] ring-1 ring-[#E8DDD4] hover:ring-[#B9A99B]"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <AnimatePresence mode="popLayout">
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
