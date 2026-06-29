"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle, Sparkles } from "lucide-react";
import { TAGLINE } from "@/lib/constants";

const trustChips = [
  "🚗 Livraison Jérusalem",
  "📍 Retrait Kyriat Yovel",
  "🏢 Entreprises & particuliers",
  "📲 WhatsApp",
];

export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-8 sm:px-6 sm:pb-24 sm:pt-12">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#FFFDF9] px-4 py-1.5 text-xs font-medium text-[#8B6F5A] shadow-sm ring-1 ring-[#E8DDD4]">
            <Sparkles className="h-3.5 w-3.5 text-[#D8B978]" />
            Box brunch premium à Jérusalem
          </div>

          <h1 className="font-serif text-4xl leading-[1.15] tracking-tight text-[#1F1B18] sm:text-5xl lg:text-[3.25rem]">
            {TAGLINE}
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#766A61] sm:text-lg">
            Des box sucrées et salées aussi belles que variées, livrées
            directement chez vous à Jérusalem.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <button
              onClick={() => scrollTo("#nos-box")}
              className="rounded-full bg-[#8B6F5A] px-8 py-4 text-sm font-semibold text-[#FFFDF9] shadow-lg shadow-[#8B6F5A]/20 transition-all hover:bg-[#7A604D] hover:shadow-xl"
            >
              Commander maintenant
            </button>
            <button
              onClick={() => scrollTo("#composer")}
              className="rounded-full border border-[#B9A99B] bg-[#FFFDF9] px-8 py-4 text-sm font-semibold text-[#8B6F5A] transition-all hover:border-[#8B6F5A] hover:bg-[#FAF3EE]"
            >
              Composer ma box
            </button>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {trustChips.map((chip) => (
              <span
                key={chip}
                className="rounded-full bg-[#FFFDF9]/80 px-3.5 py-2 text-xs font-medium text-[#766A61] ring-1 ring-[#E8DDD4]"
              >
                {chip}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl shadow-[#8B6F5A]/15 ring-1 ring-[#E8DDD4] sm:aspect-[3/4]">
            <Image
              src="/images/hero-brunch-box.jpg"
              alt="Box brunch Brunchy's"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1F1B18]/30 via-transparent to-transparent" />

            <div className="absolute left-4 top-4 rounded-full bg-[#FFFDF9]/95 px-4 py-2 text-xs font-semibold text-[#8B6F5A] shadow-md backdrop-blur-sm">
              À partir de 80₪
            </div>

            <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-[#25D366]/95 px-4 py-2.5 text-xs font-semibold text-white shadow-lg backdrop-blur-sm">
              <MessageCircle className="h-4 w-4" />
              Commande via WhatsApp
            </div>
          </div>

          <div className="absolute -bottom-4 -left-4 hidden h-24 w-24 rounded-full bg-[#D8B978]/20 blur-2xl sm:block" />
          <div className="absolute -right-4 -top-4 hidden h-32 w-32 rounded-full bg-[#B9A99B]/20 blur-2xl sm:block" />
        </motion.div>
      </div>
    </section>
  );
}
