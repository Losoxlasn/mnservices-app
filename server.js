// ===============================
// IMPORTS
// ===============================
import express from "express";
import bodyParser from "body-parser";
import fetch from "node-fetch";
import fs from "fs";
import PDFDocument from "pdfkit";
import dotenv from "dotenv";

dotenv.config();
// ===============================
// CONFIG
// ===============================
const app = express();
app.use(bodyParser.json());

const PORT = process.env.PORT || 4000;
const INSTANCE_ID = process.env.ULTRAMSG_INSTANCE_ID;
const TOKEN = process.env.ULTRAMSG_TOKEN;

// ===============================
// FILES & FOLDERS
// ===============================
const DATA = "./data";
const INVOICES = "./invoices";

const FILES = {
  sessions: `${DATA}/sessions.json`,
  orders: `${DATA}/orders.json`,
  payments: `${DATA}/payments.json`,
  clients: `${DATA}/clients.json`
};

if (!fs.existsSync(DATA)) fs.mkdirSync(DATA);
if (!fs.existsSync(INVOICES)) fs.mkdirSync(INVOICES);

for (const f of Object.values(FILES)) {
  if (!fs.existsSync(f)) fs.writeFileSync(f, "{}");
}

// ===============================
// UTILS
// ===============================
const load = (p) => {
  try {
    return JSON.parse(fs.readFileSync(p, "utf8") || "{}");
  } catch {
    fs.writeFileSync(p, "{}");
    return {};
  }
};
const save = (p, d) => fs.writeFileSync(p, JSON.stringify(d, null, 2));
const orderId = () => "CMD-" + Date.now();

// ===============================
// DATA
// ===============================
let sessions = load(FILES.sessions);
let orders = load(FILES.orders);
let payments = load(FILES.payments);
let clients = load(FILES.clients);

// ===============================
// MENUS
// ===============================
const mainMenu = () => `👋 Bienvenue chez MN SERVICES

1️⃣ Marketing digital  
2️⃣ Bots WhatsApp`;

const marketingMenu = () => `📈 Marketing digital
1️⃣ Facebook Ads – 25 000 FCFA
2️⃣ Community management – 40 000 FCFA`;

const botMenu = () => `🤖 Bots WhatsApp
1️⃣ Bot simple – 30 000 FCFA
2️⃣ Bot business – 60 000 FCFA`;

const payMenu = (total) => `💳 Paiement

Montant : ${total} FCFA

📌 Wave / OM : 77 208 04 16

➡️ Envoyez la *référence de transaction*`;

const deliveryMessage = (id) => `✅ Paiement confirmé
Commande : ${id}

📄 Facture envoyée
Merci pour votre confiance.`;

// ===============================
// SEND MESSAGE
// ===============================
async function sendMessage(to, text) {
  const url = `https://api.ultramsg.com/${INSTANCE_ID}/messages/chat?token=${TOKEN}`;
  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ to: `${to}@c.us`, body: text })
  });
}

// ===============================
// SEND FILE
// ===============================
async function sendFile(to, filePath) {
  const url = `https://api.ultramsg.com/${INSTANCE_ID}/messages/document?token=${TOKEN}`;
  const file = fs.readFileSync(filePath, { encoding: "base64" });

  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      to: `${to}@c.us`,
      filename: filePath.split("/").pop(),
      document: file
    })
  });
}

// ===============================
// FACTURE PDF
// ===============================
function generateInvoice(order, client) {
  const filePath = `${INVOICES}/facture-${order.id}.pdf`;
  const doc = new PDFDocument();

  doc.pipe(fs.createWriteStream(filePath));

  doc.fontSize(18).text("FACTURE MN SERVICES", { align: "center" });
  doc.moveDown();

  doc.fontSize(12).text(`Commande : ${order.id}`);
  doc.text(`Client : ${client}`);
  doc.text(`Date : ${new Date().toLocaleDateString()}`);
  doc.moveDown();

  doc.text(`Service : ${order.service.name}`);
  doc.text(`Montant : ${order.total} FCFA`);
  doc.moveDown();

  doc.text("Merci pour votre confiance.", { align: "center" });

  doc.end();
  return filePath;
}

// ===============================
// WEBHOOK
// ===============================
app.post("/whatsapp/webhook", async (req, res) => {
  res.sendStatus(200);
  const msg = req.body?.data;
  if (!msg || msg.fromMe) return;

  const from = msg.from.replace("@c.us", "");
  const text = msg.body.trim();

  if (!sessions[from]) {
    sessions[from] = { step: "menu" };
    save(FILES.sessions, sessions);
    return sendMessage(from, mainMenu());
  }

  const user = sessions[from];

  if (user.step === "menu") {
    user.step = text === "1" ? "marketing" : "bots";
    save(FILES.sessions, sessions);
    return sendMessage(from, text === "1" ? marketingMenu() : botMenu());
  }

  if (["marketing", "bots"].includes(user.step)) {
    const items = {
      marketing: [
        { name: "Facebook Ads", price: 25000 },
        { name: "Community management", price: 40000 }
      ],
      bots: [
        { name: "Bot simple", price: 30000 },
        { name: "Bot business", price: 60000 }
      ]
    };

    const service = items[user.step][parseInt(text) - 1];
    const id = orderId();

    orders[id] = {
      id,
      client: from,
      service,
      total: service.price,
      status: "EN ATTENTE"
    };

    user.step = "payment";
    user.orderId = id;

    save(FILES.orders, orders);
    save(FILES.sessions, sessions);

    return sendMessage(from, payMenu(service.price));
  }

  if (user.step === "payment") {
    const ref = text.toUpperCase();
    if (payments[ref]) return sendMessage(from, "❌ Référence déjà utilisée");

    payments[ref] = { order: user.orderId, date: new Date().toISOString() };
    orders[user.orderId].status = "PAYÉ";

    clients[from] = clients[from] || { totalOrders: 0, totalSpent: 0 };
    clients[from].totalOrders += 1;
    clients[from].totalSpent += orders[user.orderId].total;

    const invoice = generateInvoice(orders[user.orderId], from);

    save(FILES.payments, payments);
    save(FILES.orders, orders);
    save(FILES.clients, clients);

    await sendMessage(from, deliveryMessage(user.orderId));
    await sendFile(from, invoice);

    user.step = "menu";
    save(FILES.sessions, sessions);
  }
});

// ===============================
// START
// ===============================

app.get("/", (req, res) => {
  res.send("MN Services API en ligne 🚀");
});

app.listen(PORT, () => {
  console.log(`✅ Serveur lancé sur http://localhost:${PORT}`);
});