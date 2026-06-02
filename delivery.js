import fetch from "node-fetch";
import fs from "fs";
import path from "path";

const ULTRAMSG_INSTANCE = process.env.ULTRAMSG_INSTANCE;
const ULTRAMSG_TOKEN = process.env.ULTRAMSG_TOKEN;

export async function sendDocument(phone, fileName) {
  const filePath = path.resolve("documents", fileName);

  if (!fs.existsSync(filePath)) {
    throw new Error("Document introuvable");
  }

  const url = `https://api.ultramsg.com/${157536}/messages/document`;

  const body = {
    token: bv3vvnlv5d9pjlmb,
    to: phone,
    filename: fileName,
    document: fs.readFileSync(filePath).toString("base64"),
    caption: "📄 Votre document MN SERVICES"
  };

  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
}
export function deliverService(order) {
  return `
✅ PAIEMENT CONFIRMÉ

Merci pour votre paiement Wave.

📦 Service : ${order.service}
🧾 Référence : ${order.id}

Votre commande est maintenant en cours de livraison.
Un document ou service vous sera envoyé sous peu.

— MN SERVICES
`;
}
