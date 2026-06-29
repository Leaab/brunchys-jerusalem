"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { clsx } from "clsx";

const navLinks = [
  { href: "#nos-box", label: "Nos box" },
  { href: "#composer", label: "Composer" },
  { href: "#occasions", label: "Occasions" },
  { href: "#infos", label: "Infos" },
];

export default function Header() {
  const { itemCount, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#E8DDD4]/60 bg-[#FFFDF9]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-[4.5rem] sm:px-6">
        <Link
          href="#"
          className="flex items-center gap-2.5"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <div className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-[#D8B978]/40">
            <Image
              src="/images/logo-brunchys.png"
              alt="Brunchy's"
              fill
              className="object-cover"
              sizes="40px"
              priority
            />
          </div>
          <span className="font-serif text-xl tracking-tight text-[#1F1B18]">
            Brunchy&apos;s
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="text-sm font-medium text-[#766A61] transition-colors hover:text-[#8B6F5A]"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => scrollTo("#nos-box")}
            className="hidden rounded-full bg-[#8B6F5A] px-5 py-2.5 text-sm font-medium text-[#FFFDF9] shadow-sm transition-all hover:bg-[#7A604D] sm:inline-flex"
          >
            Commander
          </button>

          <button
            onClick={openCart}
            aria-label="Ouvrir le panier"
            className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#FAF3EE] text-[#8B6F5A] transition-colors hover:bg-[#F0E6DC]"
          >
            <ShoppingBag className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#D8B978] text-[10px] font-bold text-[#1F1B18]">
                {itemCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FAF3EE] text-[#8B6F5A] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={clsx(
          "overflow-hidden border-t border-[#E8DDD4]/40 bg-[#FFFDF9] transition-all md:hidden",
          mobileOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="flex flex-col gap-1 px-4 py-4">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="rounded-xl px-4 py-3 text-left text-sm font-medium text-[#766A61] transition-colors hover:bg-[#FAF3EE] hover:text-[#8B6F5A]"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo("#nos-box")}
            className="mt-2 rounded-full bg-[#8B6F5A] px-4 py-3 text-sm font-medium text-[#FFFDF9]"
          >
            Commander
          </button>
        </nav>
      </div>
    </header>
  );
}
