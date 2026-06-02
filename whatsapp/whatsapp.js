import fs from "fs";
import path from "path";
import { getPDF } from "../services/pdfDelivery.js";
import { logSale } from "../services/salesLogger.js";
import { businessAI } from "../ai/businessAI.js";

export function handleWhatsAppMessage(text = "", phone = "") {
  try {
    const aiResponse = businessAI(message);
if (aiResponse) return aiResponse;

    const message = String(text).toLowerCase().trim();

    if (message === "menu") {
      return `Bienvenue chez MN SERVICES

1️⃣ Étudiants
2️⃣ Entrepreneurs
3️⃣ Créateurs

Répondez par 1, 2 ou 3`;
    }

    if (["1", "2", "3"].includes(message)) {
      return `💳 Paiement Wave
📞 77 208 04 16
Nom : MN SERVICES

Après paiement envoyez : PAYÉ`;
    }
      logSale(phone, "Pack MN SERVICES", 15000);

    if (message === "payé") {
      const pdfPath = getPDF("A");

      if (!pdfPath) {
        return "❌ PDF indisponible. Contactez le support.";
      }

      return {
        type: "pdf",
        path: pdfPath,
        message: "✅ Paiement confirmé. Voici votre document PDF."
      };
    }

    return "Commande non reconnue. Tapez MENU.";
  } catch (e) {
    console.error(e);
    return "⚠️ Erreur interne.";
  }
}
