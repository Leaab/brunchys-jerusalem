import { DELIVERY_FEE } from "./constants";

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export type DeliveryMode = "pickup" | "delivery";

export interface OrderDetails {
  name: string;
  phone: string;
  date: string;
  time: string;
  address: string;
  notes: string;
  mode: DeliveryMode;
}

export function buildOrderMessage(
  items: CartItem[],
  details: OrderDetails
): string {
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryFee = details.mode === "delivery" ? DELIVERY_FEE : 0;
  const total = subtotal + deliveryFee;

  const lines = items.map(
    (item) => `• ${item.name} x${item.quantity} — ${item.price * item.quantity}₪`
  );

  const modeLabel = details.mode === "delivery" ? "Livraison" : "Retrait";

  let message = `Bonjour Brunchy's ✨

Je souhaite passer commande :

Commande :

${lines.join("\n")}

Mode : ${modeLabel}`;

  if (details.mode === "delivery") {
    message += `\nFrais de livraison : ${DELIVERY_FEE}₪
Adresse : ${details.address || "—"}`;
  }

  message += `
Date souhaitée : ${details.date || "—"}
Heure souhaitée : ${details.time || "—"}

Total estimé : ${total}₪

Nom : ${details.name || "—"}
Téléphone : ${details.phone || "—"}
Remarques : ${details.notes || "—"}

Merci de me confirmer la disponibilité 😊`;

  return message;
}

export interface ComposeFormData {
  name: string;
  phone: string;
  date: string;
  time: string;
  occasion: string;
  budget: string;
  people: string;
  type: string;
  choices: string[];
  mode: DeliveryMode;
  address: string;
  message: string;
}

export function buildComposeMessage(data: ComposeFormData): string {
  const modeLabel = data.mode === "delivery" ? "Livraison" : "Retrait";
  const choicesText =
    data.choices.length > 0
      ? data.choices.map((c) => `• ${c}`).join("\n")
      : "• —";

  return `Bonjour Brunchy's ✨

Je souhaite composer une box sur-mesure :

Nom : ${data.name || "—"}
Téléphone : ${data.phone || "—"}
Occasion : ${data.occasion || "—"}
Date souhaitée : ${data.date || "—"}
Heure souhaitée : ${data.time || "—"}
Nombre de personnes : ${data.people || "—"}
Budget souhaité : ${data.budget ? `${data.budget}₪` : "—"}
Type : ${data.type || "—"}

Envies :

${choicesText}

Mode : ${modeLabel}
Adresse : ${data.mode === "delivery" ? data.address || "—" : "—"}

Remarques :
${data.message || "—"}

Merci de me confirmer ce qui est possible selon les stocks 😊`;
}
