"use client";

import Image from "next/image";
import { Instagram, MessageCircle } from "lucide-react";
import {
  TAGLINE,
  WHATSAPP_DISPLAY,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  getWhatsAppUrl,
} from "@/lib/constants";

export default function Footer() {
  const whatsappMessage = "Bonjour Brunchy's ✨\n\nJe souhaite passer commande.";

  return (
    <footer className="border-t border-[#E8DDD4] bg-[#FFFDF9] px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <div className="relative h-16 w-16 overflow-hidden rounded-full ring-2 ring-[#D8B978]/40">
            <Image
              src="/images/logo-brunchys.png"
              alt="Brunchy's"
              fill
              className="object-cover"
              sizes="64px"
            />
          </div>

          <h3 className="mt-4 font-serif text-2xl text-[#1F1B18]">
            Brunchy&apos;s
          </h3>
          <p className="mt-2 text-sm text-[#766A61]">{TAGLINE}</p>

          <div className="mt-8 grid w-full max-w-md gap-3 text-sm text-[#766A61]">
            <a
              href={getWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 transition-colors hover:text-[#8B6F5A]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp : {WHATSAPP_DISPLAY}
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 transition-colors hover:text-[#8B6F5A]"
            >
              <Instagram className="h-4 w-4" />
              Instagram : {INSTAGRAM_HANDLE}
            </a>
            <p>📍 Retrait : Kyriat Yovel</p>
            <p>🚗 Livraison : tout Jérusalem</p>
          </div>

          <a
            href={getWhatsAppUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-[#1DA851]"
          >
            <MessageCircle className="h-5 w-5" />
            Commander sur WhatsApp
          </a>

          <p className="mt-10 text-xs text-[#B9A99B]">
            © {new Date().getFullYear()} Brunchy&apos;s — Jérusalem
          </p>
        </div>
      </div>
    </footer>
  );
}
