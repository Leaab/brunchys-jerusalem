"use client";

import { motion } from "framer-motion";
const occasions = [
  { title: "Naissance", emoji: "👶" },
  { title: "Anniversaire", emoji: "🎂" },
  { title: "Cadeau", emoji: "🎁" },
  { title: "Entreprises", emoji: "🏢" },
  { title: "Brunch entre amis", emoji: "🥂" },
  { title: "Plaisir du quotidien", emoji: "✨" },
];

export default function OccasionsSection() {
  return (
    <section
      id="occasions"
      className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="font-serif text-3xl text-[#1F1B18] sm:text-4xl">
            Pour tous vos plus beaux moments
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-[#766A61]">
            Naissance, anniversaire, attention particulière, brunch entre amis,
            réunion d&apos;entreprise ou simple envie de faire plaisir…
            Brunchy&apos;s vous accompagne avec des box généreuses, belles et
            gourmandes.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {occasions.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group rounded-3xl bg-[#FFFDF9] p-6 shadow-sm ring-1 ring-[#E8DDD4] transition-all hover:shadow-lg hover:shadow-[#8B6F5A]/10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FAF3EE] text-2xl transition-colors group-hover:bg-[#F0E6DC]">
                {item.emoji}
              </div>
              <h3 className="mt-4 font-serif text-lg text-[#1F1B18]">
                {item.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
