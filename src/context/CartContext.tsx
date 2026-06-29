"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { DELIVERY_FEE } from "@/lib/constants";
import type { CartItem, OrderDetails } from "@/lib/whatsapp";

const STORAGE_KEY = "brunchys-cart";

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  toast: string | null;
  orderDetails: OrderDetails;
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  setOrderDetails: (details: Partial<OrderDetails>) => void;
  subtotal: number;
  deliveryFee: number;
  total: number;
  itemCount: number;
  dismissToast: () => void;
}

const defaultOrderDetails: OrderDetails = {
  name: "",
  phone: "",
  date: "",
  time: "",
  address: "",
  notes: "",
  mode: "pickup",
};

const CartContext = createContext<CartContextValue | null>(null);

function loadCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [orderDetails, setOrderDetailsState] =
    useState<OrderDetails>(defaultOrderDetails);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setItems(loadCart());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }
  }, [items, hydrated]);

  const addItem = useCallback(
    (item: Omit<CartItem, "quantity">, quantity = 1) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.productId === item.productId);
        if (existing) {
          return prev.map((i) =>
            i.productId === item.productId
              ? { ...i, quantity: i.quantity + quantity }
              : i
          );
        }
        return [...prev, { ...item, quantity }];
      });
      setToast(`${item.name} ajouté au panier`);
      setIsOpen(true);
    },
    []
  );

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.productId !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, quantity } : i))
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const setOrderDetails = useCallback((details: Partial<OrderDetails>) => {
    setOrderDetailsState((prev) => ({ ...prev, ...details }));
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const deliveryFee =
    orderDetails.mode === "delivery" && items.length > 0 ? DELIVERY_FEE : 0;

  const total = subtotal + deliveryFee;
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const value = useMemo(
    () => ({
      items,
      isOpen,
      toast,
      orderDetails,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      openCart,
      closeCart,
      setOrderDetails,
      subtotal,
      deliveryFee,
      total,
      itemCount,
      dismissToast,
    }),
    [
      items,
      isOpen,
      toast,
      orderDetails,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      openCart,
      closeCart,
      setOrderDetails,
      subtotal,
      deliveryFee,
      total,
      itemCount,
      dismissToast,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
