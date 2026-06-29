"use client";

import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function MobileCartBar() {
  const { itemCount, total, openCart } = useCart();

  if (itemCount === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#E8DDD4] bg-[#FFFDF9]/95 p-3 backdrop-blur-md sm:hidden">
      <button
        onClick={openCart}
        className="flex w-full items-center justify-between rounded-2xl bg-[#8B6F5A] px-5 py-3.5 text-[#FFFDF9] shadow-lg"
      >
        <div className="flex items-center gap-3">
          <div className="relative">
            <ShoppingBag className="h-5 w-5" />
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#D8B978] text-[9px] font-bold text-[#1F1B18]">
              {itemCount}
            </span>
          </div>
          <span className="text-sm font-semibold">Voir le panier</span>
        </div>
        <span className="text-sm font-bold">{total}₪</span>
      </button>
    </div>
  );
}
