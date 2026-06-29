"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
  MessageCircle,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { buildOrderMessage } from "@/lib/whatsapp";
import { getWhatsAppUrl, DELIVERY_FEE } from "@/lib/constants";
import { clsx } from "clsx";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    orderDetails,
    setOrderDetails,
    subtotal,
    deliveryFee,
    total,
  } = useCart();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleSubmit = () => {
    if (items.length === 0) return;
    const message = buildOrderMessage(items, orderDetails);
    window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[60] bg-[#1F1B18]/40 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed bottom-0 right-0 top-0 z-[70] flex w-full max-w-md flex-col bg-[#FFFDF9] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E8DDD4] px-5 py-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-[#8B6F5A]" />
                <h2 className="font-serif text-xl text-[#1F1B18]">Mon panier</h2>
              </div>
              <button
                onClick={closeCart}
                aria-label="Fermer le panier"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF3EE] text-[#766A61] hover:text-[#8B6F5A]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FAF3EE]">
                    <ShoppingBag className="h-8 w-8 text-[#B9A99B]" />
                  </div>
                  <p className="mt-4 font-medium text-[#1F1B18]">
                    Votre panier est vide
                  </p>
                  <p className="mt-1 text-sm text-[#766A61]">
                    Ajoutez une box gourmande pour commencer
                  </p>
                  <button
                    onClick={() => {
                      closeCart();
                      document
                        .querySelector("#nos-box")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="mt-6 rounded-full bg-[#8B6F5A] px-6 py-3 text-sm font-semibold text-[#FFFDF9]"
                  >
                    Voir nos box
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.productId}
                      className="rounded-2xl bg-[#FAF3EE] p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-medium text-[#1F1B18]">
                            {item.name}
                          </h3>
                          <p className="mt-0.5 text-sm text-[#766A61]">
                            {item.price}₪ / unité
                          </p>
                        </div>
                        <button
                          onClick={() => removeItem(item.productId)}
                          aria-label={`Retirer ${item.name}`}
                          className="text-[#B9A99B] transition-colors hover:text-red-500"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-2 rounded-full bg-[#FFFDF9] p-1">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.quantity - 1
                              )
                            }
                            aria-label="Diminuer"
                            className="flex h-7 w-7 items-center justify-center rounded-full text-[#8B6F5A]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-6 text-center text-sm font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.quantity + 1
                              )
                            }
                            aria-label="Augmenter"
                            className="flex h-7 w-7 items-center justify-center rounded-full text-[#8B6F5A]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="font-semibold text-[#8B6F5A]">
                          {item.price * item.quantity}₪
                        </span>
                      </div>
                    </div>
                  ))}

                  <div className="rounded-2xl bg-[#FAF3EE] p-4">
                    <p className="mb-3 text-sm font-medium text-[#1F1B18]">
                      Mode de réception
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {(["pickup", "delivery"] as const).map((mode) => (
                        <button
                          key={mode}
                          onClick={() => setOrderDetails({ mode })}
                          className={clsx(
                            "rounded-xl py-2.5 text-sm font-medium transition-all",
                            orderDetails.mode === mode
                              ? "bg-[#8B6F5A] text-[#FFFDF9]"
                              : "bg-[#FFFDF9] text-[#766A61] ring-1 ring-[#E8DDD4]"
                          )}
                        >
                          {mode === "pickup" ? "Retrait" : "Livraison"}
                        </button>
                      ))}
                    </div>
                    {orderDetails.mode === "delivery" && (
                      <p className="mt-2 text-xs text-[#766A61]">
                        Frais de livraison : +{DELIVERY_FEE}₪
                      </p>
                    )}
                  </div>

                  <div className="space-y-3">
                    <FormField
                      label="Nom"
                      value={orderDetails.name}
                      onChange={(v) => setOrderDetails({ name: v })}
                      required
                    />
                    <FormField
                      label="Téléphone"
                      value={orderDetails.phone}
                      onChange={(v) => setOrderDetails({ phone: v })}
                      type="tel"
                      required
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <FormField
                        label="Date souhaitée"
                        value={orderDetails.date}
                        onChange={(v) => setOrderDetails({ date: v })}
                        type="date"
                      />
                      <FormField
                        label="Heure souhaitée"
                        value={orderDetails.time}
                        onChange={(v) => setOrderDetails({ time: v })}
                        type="time"
                      />
                    </div>
                    {orderDetails.mode === "delivery" && (
                      <FormField
                        label="Adresse"
                        value={orderDetails.address}
                        onChange={(v) => setOrderDetails({ address: v })}
                        required
                      />
                    )}
                    <FormField
                      label="Remarques"
                      value={orderDetails.notes}
                      onChange={(v) => setOrderDetails({ notes: v })}
                      multiline
                    />
                  </div>
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[#E8DDD4] bg-[#FFFDF9] p-5">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#766A61]">
                    <span>Sous-total</span>
                    <span>{subtotal}₪</span>
                  </div>
                  {deliveryFee > 0 && (
                    <div className="flex justify-between text-[#766A61]">
                      <span>Livraison</span>
                      <span>{deliveryFee}₪</span>
                    </div>
                  )}
                  <div className="flex justify-between pt-1 text-base font-semibold text-[#1F1B18]">
                    <span>Total</span>
                    <span className="text-[#8B6F5A]">{total}₪</span>
                  </div>
                </div>

                <button
                  onClick={handleSubmit}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-4 text-sm font-semibold text-white shadow-lg transition-all hover:bg-[#1DA851]"
                >
                  <MessageCircle className="h-5 w-5" />
                  Valider ma commande sur WhatsApp
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function FormField({
  label,
  value,
  onChange,
  type = "text",
  required,
  multiline,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  multiline?: boolean;
}) {
  const baseClass =
    "w-full rounded-xl border border-[#E8DDD4] bg-[#FFFDF9] px-4 py-2.5 text-sm text-[#1F1B18] placeholder:text-[#B9A99B] focus:border-[#8B6F5A] focus:outline-none focus:ring-2 focus:ring-[#8B6F5A]/20";

  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-[#766A61]">
        {label}
        {required && <span className="text-[#8B6F5A]"> *</span>}
      </label>
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          className={baseClass}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          className={baseClass}
        />
      )}
    </div>
  );
}
