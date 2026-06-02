import fs from "fs";
import { products } from "./products.js";
import { confirmPayment } from "../automation/wave.js";
import { upsellMessage } from "../automation/upsell.js";

const dataFile = "./data/clients.json";

function saveClient(client) {
  const clients = JSON.parse(fs.readFileSync(dataFile));
  clients.push(client);
  fs.writeFileSync(dataFile, JSON.stringify(clients, null, 2));
}

export function handleMessage(from, message) {
  message = message.toLowerCase();

  if (message === "bonjour" || message === "salut") {
    return `Bienvenue chez MN SERVICES 🚀

1️⃣ Bot WhatsApp Business
2️⃣ Services digitaux

Répondez par 1 ou 2.`;
  }

  if (message === "1") {
    return `🤖 ${products.bot.name}

💰 ${products.bot.price}

📲 Paiement Wave :
${process.env.WAVE_NUMBER}

📝 Motif OBLIGATOIRE :
BOT-${from}

Après paiement, répondez :
PAYÉ`;
  }

  if (message === "payé") {
    const ok = confirmPayment(from);

    if (!ok) {
      saveClient({
        phone: from,
        product: "bot",
        status: "pending",
        date: new Date().toISOString()
      });

      return `⏳ Paiement enregistré.
Vérification automatique en cours.`;
    }

    return `✅ Paiement confirmé !

📦 Livraison :
${products.bot.delivery}

${upsellMessage()}`;
  }

  if (message === "upgrade") {
    return `✅ Upgrade accepté.

📲 Paiement Wave :
${process.env.WAVE_NUMBER}

📝 Motif :
UPGRADE-${from}`;
  }

  return `Commande inconnue.
Tapez *Bonjour* pour recommencer.`;
}
return `Bienvenue chez MN SERVICES 🚀

1️⃣ Bot WhatsApp Business
2️⃣ Services digitaux
3️⃣ Projets institutionnels

Répondez par 1, 2 ou 3.`;

if (message === "3") {
  return `📄 PROGRAMME POST-FORMATION – CLÉ EN MAIN

✅ Document institutionnel complet
✅ Word + PDF
✅ Personnalisation totale
✅ Idéal ONG / Mairie / Projet financé

💰 Prix :
• Document seul : 150 000 FCFA
• Projet prêt bailleur : 300 000 FCFA

📲 Paiement Wave :
${process.env.WAVE_NUMBER}

📝 Motif :
PROJET-${from}

Répondez :
PROJET PAYÉ`;
}
