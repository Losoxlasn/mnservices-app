import fetch from "node-fetch";
import fs from "fs";
import { services } from "../services/services.js";
import { waveMessage } from "../payments/wave.js";

const INSTANCE = "instance157536";
const TOKEN = "bv3vvnlv5d9pjlmb";
const ADMIN = "221772080416";
const DB = "./db/clients.json";

function send(to, body) {
  return fetch(`https://api.ultramsg.com/${INSTANCE}/messages/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token: TOKEN, to, body })
  });
}

function db() {
  return JSON.parse(fs.readFileSync(DB));
}

function save(data) {
  fs.writeFileSync(DB, JSON.stringify(data, null, 2));
}

export async function handleMessage(from, text) {
  const msg = text.toLowerCase().trim();
  const clients = db();

  // MENU
  if (msg === "menu") {
    let m = "📋 *SERVICES MN SERVICES*\n\n";
    services.forEach((s, i) => {
      m += `${i + 1}. ${s.nom} — ${s.prix}$\n`;
    });
    return send(from, m + "\nRépondez par le numéro");
  }

  // COMMANDE
  if (["1", "2", "3"].includes(msg)) {
    const s = services[msg - 1];
    const ref = "MN-" + Date.now();

    clients.push({
      from,
      service: s.id,
      ref,
      prix: s.prix,
      abonnement: s.abonnement,
      status: "en_attente"
    });

    save(clients);
    return send(from, waveMessage(s.prix, ref));
  }

  // VALIDATION PAIEMENT
  if (msg.startsWith("paye")) {
    const ref = msg.split(" ")[1];
    const c = clients.find(x => x.ref === ref);

    if (c) {
      c.status = "actif";
      c.lastPayment = Date.now();
      save(clients);
      return send(from, "✅ Paiement confirmé. Service activé.");
    }
  }

  // ADMIN
  if (from === ADMIN && msg.startsWith("admin")) {
    if (msg === "admin ventes") {
      return send(from, "💰 Total ventes : " + clients.length);
    }
    if (msg === "admin clients") {
      const actifs = clients.filter(c => c.status === "actif").length;
      return send(from, "👥 Clients actifs : " + actifs);
    }
  }

  // DEFAULT
  return send(from, "Bienvenue MN SERVICES\nTapez *menu*");
}
