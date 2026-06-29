"use client";

import { motion } from "framer-motion";
import { Shield, MapPin, Truck } from "lucide-react";

export default function KashrutSection() {
  return (
    <section id="infos" className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-[2rem] bg-gradient-to-br from-[#FFFDF9] to-[#FAF3EE] p-8 text-center shadow-sm ring-1 ring-[#E8DDD4] sm:p-12"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#D8B978]/20">
            <Shield className="h-7 w-7 text-[#8B6F5A]" />
          </div>

          <p className="mt-6 font-serif text-xl text-[#1F1B18] sm:text-2xl">
            Sous la supervision de Rav Y. Arrouas שליט״א
          </p>

          <div className="mt-8 space-y-3 text-sm leading-relaxed text-[#766A61]">
            <p className="flex items-center justify-center gap-2">
              <Truck className="h-4 w-4 shrink-0 text-[#8B6F5A]" />
              Commandes selon disponibilité des stocks. Livraison dans tout
              Jérusalem +40₪.
            </p>
            <p className="flex items-center justify-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-[#8B6F5A]" />
              Retrait possible à Kyriat Yovel.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
