"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Toast() {
  const { toast, dismissToast } = useCart();

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(dismissToast, 3000);
    return () => clearTimeout(timer);
  }, [toast, dismissToast]);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-24 left-4 right-4 z-50 mx-auto flex max-w-sm items-center gap-3 rounded-2xl bg-[#1F1B18] px-4 py-3.5 text-sm text-[#FFFDF9] shadow-xl sm:bottom-8 sm:left-auto sm:right-8"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#25D366]">
            <Check className="h-4 w-4" />
          </div>
          <span>{toast}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
