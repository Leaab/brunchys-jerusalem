"use client";

import { useState } from "react";
import Image from "next/image";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/data/products";
import { clsx } from "clsx";

interface ProductCardProps {
  product: Product;
  index: number;
}

const categoryColors: Record<string, string> = {
  Sucré: "bg-[#FAF3EE] text-[#8B6F5A]",
  Salé: "bg-[#F0E8E0] text-[#766A61]",
  Mixte: "bg-[#F5F0E8] text-[#8B6F5A]",
};

export default function ProductCard({ product, index }: ProductCardProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [imageError, setImageError] = useState(false);

  const handleAdd = () => {
    addItem(
      {
        productId: product.id,
        name: product.name,
        price: product.price,
      },
      quantity
    );
    setQuantity(1);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group flex flex-col overflow-hidden rounded-3xl bg-[#FFFDF9] shadow-sm ring-1 ring-[#E8DDD4] transition-shadow hover:shadow-lg hover:shadow-[#8B6F5A]/10"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {imageError ? (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FAF3EE] via-[#F0E6DC] to-[#E8DDD4] p-6">
            <span className="font-serif text-lg text-[#8B6F5A]">
              {product.name}
            </span>
          </div>
        ) : (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            onError={() => setImageError(true)}
          />
        )}
        <span
          className={clsx(
            "absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold",
            categoryColors[product.category]
          )}
        >
          {product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-xl text-[#1F1B18]">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#766A61]">
          {product.description}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-2xl font-semibold text-[#8B6F5A]">
            {product.price}₪
          </span>

          <div className="flex items-center gap-2 rounded-full bg-[#FAF3EE] p-1">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              aria-label="Diminuer la quantité"
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#8B6F5A] transition-colors hover:bg-[#FFFDF9]"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-6 text-center text-sm font-semibold text-[#1F1B18]">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              aria-label="Augmenter la quantité"
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#8B6F5A] transition-colors hover:bg-[#FFFDF9]"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        <button
          onClick={handleAdd}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#8B6F5A] py-3.5 text-sm font-semibold text-[#FFFDF9] transition-all hover:bg-[#7A604D]"
        >
          <ShoppingBag className="h-4 w-4" />
          Ajouter au panier
        </button>
      </div>
    </motion.article>
  );
}
