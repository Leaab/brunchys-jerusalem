"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { buildComposeMessage, type ComposeFormData } from "@/lib/whatsapp";
import { getWhatsAppUrl } from "@/lib/constants";
import { clsx } from "clsx";

const occasions = [
  "Naissance",
  "Anniversaire",
  "Cadeau",
  "Brunch",
  "Entreprise",
  "Autre",
];

const types = ["Sucré", "Salé", "Mixte"];

const choices = [
  "Viennoiseries",
  "Crêpes",
  "Pancakes",
  "Gaufres",
  "Cookies",
  "Fruits",
  "Yaourt granola",
  "Jus",
  "Fromages",
  "Salades",
  "Quiches",
  "Dips",
  "Shakshouka",
  "Toppings",
];

const initialForm: ComposeFormData = {
  name: "",
  phone: "",
  date: "",
  time: "",
  occasion: "",
  budget: "",
  people: "",
  type: "",
  choices: [],
  mode: "pickup",
  address: "",
  message: "",
};

export default function ComposeBoxForm() {
  const [form, setForm] = useState<ComposeFormData>(initialForm);

  const update = (partial: Partial<ComposeFormData>) => {
    setForm((prev) => ({ ...prev, ...partial }));
  };

  const toggleChoice = (choice: string) => {
    setForm((prev) => ({
      ...prev,
      choices: prev.choices.includes(choice)
        ? prev.choices.filter((c) => c !== choice)
        : [...prev.choices, choice],
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = buildComposeMessage(form);
    window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="composer"
      className="scroll-mt-20 bg-[#FFFDF9] px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="font-serif text-3xl text-[#1F1B18] sm:text-4xl">
            Compose ta box ✨
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#766A61]">
            Choisissez vos envies, votre budget et votre occasion. Nous
            préparons une box sur-mesure selon les stocks disponibles.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="mt-10 space-y-5 rounded-[2rem] bg-[#FAF3EE] p-6 shadow-sm ring-1 ring-[#E8DDD4] sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Nom"
              value={form.name}
              onChange={(v) => update({ name: v })}
              required
            />
            <Field
              label="Téléphone"
              value={form.phone}
              onChange={(v) => update({ phone: v })}
              type="tel"
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Date souhaitée"
              value={form.date}
              onChange={(v) => update({ date: v })}
              type="date"
            />
            <Field
              label="Heure souhaitée"
              value={form.time}
              onChange={(v) => update({ time: v })}
              type="time"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#766A61]">
              Occasion
            </label>
            <select
              value={form.occasion}
              onChange={(e) => update({ occasion: e.target.value })}
              className="w-full rounded-xl border border-[#E8DDD4] bg-[#FFFDF9] px-4 py-2.5 text-sm text-[#1F1B18] focus:border-[#8B6F5A] focus:outline-none focus:ring-2 focus:ring-[#8B6F5A]/20"
            >
              <option value="">Choisir une occasion</option>
              {occasions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Budget souhaité (₪)"
              value={form.budget}
              onChange={(v) => update({ budget: v })}
              type="number"
            />
            <Field
              label="Nombre de personnes"
              value={form.people}
              onChange={(v) => update({ people: v })}
              type="number"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium text-[#766A61]">
              Type
            </label>
            <div className="flex flex-wrap gap-2">
              {types.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => update({ type: t })}
                  className={clsx(
                    "rounded-full px-4 py-2 text-sm font-medium transition-all",
                    form.type === t
                      ? "bg-[#8B6F5A] text-[#FFFDF9]"
                      : "bg-[#FFFDF9] text-[#766A61] ring-1 ring-[#E8DDD4]"
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium text-[#766A61]">
              Vos envies
            </label>
            <div className="flex flex-wrap gap-2">
              {choices.map((choice) => (
                <button
                  key={choice}
                  type="button"
                  onClick={() => toggleChoice(choice)}
                  className={clsx(
                    "rounded-full px-3.5 py-2 text-xs font-medium transition-all",
                    form.choices.includes(choice)
                      ? "bg-[#D8B978] text-[#1F1B18]"
                      : "bg-[#FFFDF9] text-[#766A61] ring-1 ring-[#E8DDD4]"
                  )}
                >
                  {choice}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium text-[#766A61]">
              Mode de réception
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(["pickup", "delivery"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => update({ mode })}
                  className={clsx(
                    "rounded-xl py-2.5 text-sm font-medium transition-all",
                    form.mode === mode
                      ? "bg-[#8B6F5A] text-[#FFFDF9]"
                      : "bg-[#FFFDF9] text-[#766A61] ring-1 ring-[#E8DDD4]"
                  )}
                >
                  {mode === "pickup" ? "Retrait" : "Livraison"}
                </button>
              ))}
            </div>
          </div>

          {form.mode === "delivery" && (
            <Field
              label="Adresse"
              value={form.address}
              onChange={(v) => update({ address: v })}
            />
          )}

          <Field
            label="Message / remarques"
            value={form.message}
            onChange={(v) => update({ message: v })}
            multiline
          />

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-4 text-sm font-semibold text-white shadow-lg transition-all hover:bg-[#1DA851]"
          >
            <MessageCircle className="h-5 w-5" />
            Envoyer ma demande sur WhatsApp
          </button>
        </motion.form>
      </div>
    </section>
  );
}

function Field({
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
